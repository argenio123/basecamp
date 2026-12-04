import { spawn } from "node:child_process";
import { existsSync } from "node:fs";
import { mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { dirname, resolve } from "node:path";

const baseUrl = new URL(process.argv[2] || "http://localhost:3000");
const outputPath = resolve(process.argv[3] || "mobile-route-audit.json");
const screenshotDirectory = process.argv[4] ? resolve(process.argv[4]) : null;
const viewport = { width: 390, height: 844, deviceScaleFactor: 1, mobile: true };
const representativeScreenshotRoutes = [
  "/",
  "/membership/price-guide",
  "/schedule/timetable",
  "/facilities/recovery",
  "/visit/guides/manila",
  "/schedule/book",
  "/fil",
  "/fil/visit/guides/manila",
];
const normaliseRoute = (route) => route === "/" ? route : route.replace(/\/+$/, "");
const screenshotRouteSet = new Set(representativeScreenshotRoutes.map(normaliseRoute));
const mobileMenuInteractionRoutes = new Set(["/", "/fil"]);
const screenshotFileName = (route) => {
  const key = normaliseRoute(route);
  if (key === "/") return "en-home.png";
  if (key === "/fil") return "fil-home.png";
  return `${key.replace(/^\//, "").replaceAll("/", "--")}.png`;
};
const chromeCandidates = [
  process.env.CHROME_PATH,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files/BraveSoftware/Brave-Browser/Application/brave.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
].filter(Boolean);
const chromePath = chromeCandidates.find(existsSync);
if (!chromePath) throw new Error("Set CHROME_PATH or install Chrome, Brave, or Edge.");

const profile = await mkdtemp(resolve(tmpdir(), "basecamp-mobile-audit-"));
const chrome = spawn(chromePath, [
  "--headless=new",
  "--hide-scrollbars",
  "--no-first-run",
  "--remote-allow-origins=*",
  "--remote-debugging-port=0",
  `--user-data-dir=${profile}`,
  "about:blank",
], { stdio: ["ignore", "ignore", "pipe"] });
let chromeLog = "";
chrome.stderr.on("data", (chunk) => { chromeLog = `${chromeLog}${chunk}`.slice(-4000); });

const browserWs = await new Promise((resolveWs, reject) => {
  const timeout = setTimeout(() => reject(new Error("Chrome did not expose a DevTools endpoint.")), 15_000);
  chrome.once("error", reject);
  chrome.stderr.on("data", (chunk) => {
    const match = String(chunk).match(/DevTools listening on (ws:\/\/\S+)/);
    if (!match) return;
    clearTimeout(timeout);
    resolveWs(match[1]);
  });
});

const devtools = new URL(browserWs);
const targetInfo = await (await fetch(`http://${devtools.host}/json/new?${encodeURIComponent("about:blank")}`, { method: "PUT" })).json();
const ws = new WebSocket(targetInfo.webSocketDebuggerUrl);
await new Promise((resolveOpen, reject) => {
  ws.addEventListener("open", resolveOpen, { once: true });
  ws.addEventListener("error", reject, { once: true });
});

let nextId = 0;
const pending = new Map();
const eventWaiters = [];
ws.addEventListener("message", async ({ data }) => {
  const raw = typeof data === "string" ? data : data instanceof Blob ? await data.text() : new TextDecoder().decode(data);
  const message = JSON.parse(raw);
  if (message.id && pending.has(message.id)) {
    const { resolve: resolveMessage, reject } = pending.get(message.id);
    pending.delete(message.id);
    if (message.error) reject(new Error(message.error.message));
    else resolveMessage(message.result);
    return;
  }
  for (let index = eventWaiters.length - 1; index >= 0; index -= 1) {
    const waiter = eventWaiters[index];
    if (message.method === waiter.method && message.sessionId === waiter.sessionId) {
      eventWaiters.splice(index, 1);
      waiter.resolve(message.params);
    }
  }
});
ws.addEventListener("close", ({ code, reason }) => {
  const error = new Error(`DevTools socket closed (${code}): ${reason || "no reason"}\n${chromeLog}`);
  for (const request of pending.values()) request.reject(error);
  pending.clear();
});

function send(method, params = {}, sessionId) {
  const id = ++nextId;
  const payload = { id, method, params, ...(sessionId ? { sessionId } : {}) };
  return new Promise((resolveMessage, reject) => {
    pending.set(id, { resolve: resolveMessage, reject });
    ws.send(JSON.stringify(payload));
  });
}

function waitFor(method, sessionId, timeoutMs = 20_000) {
  return new Promise((resolveEvent, reject) => {
    const waiter = { method, sessionId, resolve: resolveEvent };
    eventWaiters.push(waiter);
    setTimeout(() => {
      const index = eventWaiters.indexOf(waiter);
      if (index >= 0) eventWaiters.splice(index, 1);
      reject(new Error(`Timed out waiting for ${method}`));
    }, timeoutMs);
  });
}

async function evaluate(expression, { awaitPromise = false } = {}) {
  const response = await send("Runtime.evaluate", { expression, awaitPromise, returnByValue: true }, sessionId);
  if (response.exceptionDetails) {
    const detail = response.exceptionDetails.exception?.description
      || response.exceptionDetails.text
      || "Runtime evaluation failed.";
    throw new Error(detail);
  }
  if (!response.result || !("value" in response.result)) throw new Error("Runtime evaluation returned no value.");
  return response.result.value;
}

async function waitForRoute(route, timeoutMs = 20_000) {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    try {
      const state = await evaluate(`({ route: location.pathname + location.search, readyState: document.readyState })`);
      if (normaliseRoute(state.route) === normaliseRoute(route) && state.readyState === "complete") return;
    } catch {
      // A development build can replace its execution context once while compiling a newly visited route.
    }
    await new Promise((resolveDelay) => setTimeout(resolveDelay, 100));
  }
  throw new Error(`Timed out waiting for ${route} to finish loading.`);
}

async function captureRouteScreenshot(url, route) {
  // A fresh target per evidence image avoids a Chromium headless bug where fixed-header glyph/image layers can be
  // reused incompletely after many sequential navigations even though the DOM and computed styles remain correct.
  const screenshotTarget = await (await fetch(`http://${devtools.host}/json/new?${encodeURIComponent("about:blank")}`, { method: "PUT" })).json();
  const screenshotWs = new WebSocket(screenshotTarget.webSocketDebuggerUrl);
  const localPending = new Map();
  const localWaiters = [];
  let localNextId = 0;

  screenshotWs.addEventListener("message", async ({ data }) => {
    const raw = typeof data === "string" ? data : data instanceof Blob ? await data.text() : new TextDecoder().decode(data);
    const message = JSON.parse(raw);
    if (message.id && localPending.has(message.id)) {
      const request = localPending.get(message.id);
      localPending.delete(message.id);
      if (message.error) request.reject(new Error(message.error.message));
      else request.resolve(message.result);
      return;
    }
    for (let index = localWaiters.length - 1; index >= 0; index -= 1) {
      const waiter = localWaiters[index];
      if (message.method !== waiter.method) continue;
      localWaiters.splice(index, 1);
      waiter.resolve(message.params);
    }
  });
  screenshotWs.addEventListener("close", ({ code, reason }) => {
    const error = new Error(`Screenshot target closed (${code}): ${reason || "no reason"}`);
    for (const request of localPending.values()) request.reject(error);
    localPending.clear();
  });

  await new Promise((resolveOpen, reject) => {
    screenshotWs.addEventListener("open", resolveOpen, { once: true });
    screenshotWs.addEventListener("error", reject, { once: true });
  });

  const localSend = (method, params = {}) => {
    const id = ++localNextId;
    return new Promise((resolveMessage, reject) => {
      localPending.set(id, { resolve: resolveMessage, reject });
      screenshotWs.send(JSON.stringify({ id, method, params }));
    });
  };
  const localWaitFor = (method, timeoutMs = 20_000) => new Promise((resolveEvent, reject) => {
    const timer = setTimeout(() => {
      const index = localWaiters.indexOf(waiter);
      if (index >= 0) localWaiters.splice(index, 1);
      reject(new Error(`Timed out waiting for ${method} in screenshot target.`));
    }, timeoutMs);
    const waiter = {
      method,
      resolve: (value) => {
        clearTimeout(timer);
        resolveEvent(value);
      },
    };
    localWaiters.push(waiter);
  });
  const localEvaluate = async (expression, { awaitPromise = false } = {}) => {
    const response = await localSend("Runtime.evaluate", { expression, awaitPromise, returnByValue: true });
    if (response.exceptionDetails) {
      const detail = response.exceptionDetails.exception?.description
        || response.exceptionDetails.text
        || "Screenshot target evaluation failed.";
      throw new Error(detail);
    }
    if (!response.result || !("value" in response.result)) throw new Error("Screenshot target evaluation returned no value.");
    return response.result.value;
  };

  try {
    await localSend("Page.enable");
    await localSend("Runtime.enable");
    await localSend("Emulation.setDeviceMetricsOverride", viewport);
    await localSend("Emulation.setTouchEmulationEnabled", { enabled: true, maxTouchPoints: 5 });
    await localSend("Emulation.setEmulatedMedia", {
      features: [{ name: "prefers-reduced-motion", value: "reduce" }],
    });
    await localSend("Page.bringToFront");

    const loaded = localWaitFor("Page.loadEventFired");
    const navigation = await localSend("Page.navigate", { url });
    if (navigation.errorText) throw new Error(`Screenshot navigation failed: ${navigation.errorText}`);
    await loaded;

    const deadline = Date.now() + 20_000;
    while (Date.now() < deadline) {
      try {
        const state = await localEvaluate(`({ route: location.pathname + location.search, readyState: document.readyState })`);
        if (normaliseRoute(state.route) === normaliseRoute(route) && state.readyState === "complete") break;
      } catch {
        // Development mode can replace the execution context once while compiling the route.
      }
      await new Promise((resolveDelay) => setTimeout(resolveDelay, 100));
    }

    await localEvaluate(`(async () => {
        window.scrollTo(0, 0);
        // Every wait is capped, so one stalled image or video can never hold the capture (or the run) forever.
        const capped = (promise, ms) => Promise.race([promise, new Promise((resolve) => setTimeout(resolve, ms))]);
        await capped(document.fonts.ready, 5000);
        const visibleImages = [...document.images].filter((image) => {
          const rect = image.getBoundingClientRect();
          return rect.bottom > 0 && rect.top < innerHeight;
        });
        await capped(Promise.allSettled(visibleImages.map((image) => image.complete ? image.decode?.() : new Promise((resolve) => {
          image.addEventListener('load', resolve, { once: true });
          image.addEventListener('error', resolve, { once: true });
        }))), 8000);
        // Hero videos: wait for the first frame (or give up and keep the poster).
        const heroVideos = [...document.querySelectorAll('.home-hero-video, .page-hero-video')].filter((video) => video.readyState < 2);
        await capped(Promise.allSettled(heroVideos.map((video) => new Promise((resolve) => {
          video.addEventListener('loadeddata', resolve, { once: true });
          video.addEventListener('error', resolve, { once: true });
        }))), 5000);
        await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
        await new Promise((resolve) => setTimeout(resolve, 150));
        return true;
      })()`, { awaitPromise: true });

    // The top bar must be on screen before the picture is taken: a capture without it fails loudly instead of being
    // saved as if it were fine.
    const header = await localEvaluate(`(() => {
        const header = document.querySelector('header.site-header');
        if (!header) return { ok: false, reason: 'no <header class="site-header"> on the page' };
        const style = getComputedStyle(header);
        const rect = header.getBoundingClientRect();
        const ok = style.display !== 'none' && style.visibility !== 'hidden' && Number(style.opacity) > 0
          && Math.abs(rect.top) <= 1 && rect.height >= 40 && rect.width >= innerWidth - 1;
        return { ok, reason: ok ? '' : 'header top ' + Math.round(rect.top) + 'px, height ' + Math.round(rect.height) + 'px, ' + style.display + '/' + style.visibility + '/opacity ' + style.opacity };
      })()`);
    if (!header.ok) throw new Error(`Top bar not visible before the screenshot: ${header.reason}`);

    return await localSend("Page.captureScreenshot", {
      format: "png",
      fromSurface: true,
      captureBeyondViewport: false,
    });
  } finally {
    screenshotWs.close();
    await fetch(`http://${devtools.host}/json/close/${screenshotTarget.id}`).catch(() => undefined);
  }
}

const sessionId = undefined;
await send("Page.enable", {}, sessionId);
await send("Runtime.enable", {}, sessionId);
await send("Emulation.setDeviceMetricsOverride", viewport, sessionId);
await send("Emulation.setTouchEmulationEnabled", { enabled: true, maxTouchPoints: 5 }, sessionId);
await send("Emulation.setEmulatedMedia", {
  features: [{ name: "prefers-reduced-motion", value: "reduce" }],
}, sessionId);

const sitemapText = await (await fetch(new URL("/sitemap.xml", baseUrl))).text();
const routes = [...sitemapText.matchAll(/<loc>(.*?)<\/loc>/g)]
  .map((match) => new URL(match[1].replaceAll("&amp;", "&")))
  .filter((url) => url.origin === baseUrl.origin)
  .map((url) => `${url.pathname}${url.search}`);
if (!routes.length) throw new Error("No same-origin routes found in /sitemap.xml.");
if (screenshotDirectory) await mkdir(screenshotDirectory, { recursive: true });

const results = [];
const screenshots = [];
const interactions = [];
for (const route of routes) {
  const url = new URL(route, baseUrl).href;
  try {
    const loaded = waitFor("Page.loadEventFired", sessionId);
    const navigation = await send("Page.navigate", { url }, sessionId);
    if (navigation.errorText) throw new Error(`Navigation failed: ${navigation.errorText}`);
    await loaded;
    await waitForRoute(route);
    await new Promise((resolveDelay) => setTimeout(resolveDelay, 150));
    const routeResult = await evaluate(`(() => {
        const root = document.documentElement;
        const visible = (el) => {
          if (el.closest('[aria-hidden="true"], [inert]')) return false;
          const style = getComputedStyle(el);
          const rect = el.getBoundingClientRect();
          return style.display !== 'none' && style.visibility !== 'hidden' && Number(style.opacity) > 0 && rect.width > 1 && rect.height > 1;
        };
        const overflow = [...document.body.querySelectorAll('*')].filter((el) => {
          if (!visible(el)) return false;
          const rect = el.getBoundingClientRect();
          return rect.right > innerWidth + 1 || rect.left < -1;
        }).slice(0, 8).map((el) => ({
          tag: el.tagName.toLowerCase(),
          id: el.id,
          className: typeof el.className === 'string' ? el.className.slice(0, 100) : '',
          left: Math.round(el.getBoundingClientRect().left),
          right: Math.round(el.getBoundingClientRect().right),
        }));
        const nav = performance.getEntriesByType('navigation')[0];
        const bar = document.querySelector('header.site-header');
        const barStyle = bar ? getComputedStyle(bar) : null;
        const barRect = bar?.getBoundingClientRect();
        const join = document.querySelector('.header-join');
        const joinStyle = join ? getComputedStyle(join) : null;
        const joinRect = join?.getBoundingClientRect();
        return {
          title: document.title,
          h1: document.querySelector('h1')?.textContent?.trim() || '',
          readyState: document.readyState,
          status: nav?.responseStatus || 0,
          scrollY: Math.round(window.scrollY),
          viewportWidth: innerWidth,
          scrollWidth: root.scrollWidth,
          overflowPx: Math.max(0, root.scrollWidth - innerWidth),
          overflow,
          headerJoin: join ? {
            text: join.textContent?.trim() || '',
            color: joinStyle?.color || '',
            opacity: joinStyle?.opacity || '',
            left: Math.round(joinRect?.left || 0),
            width: Math.round(joinRect?.width || 0),
          } : null,
          // The top bar: present, pinned to the top, full width and not hidden (the admin and staff sign-in have none).
          header: bar ? {
            visible: barStyle.display !== 'none' && barStyle.visibility !== 'hidden' && Number(barStyle.opacity) > 0
              && Math.abs(barRect.top) <= 1 && barRect.height >= 40 && barRect.width >= innerWidth - 1,
            position: barStyle.position,
            top: Math.round(barRect.top),
            height: Math.round(barRect.height),
            seeThrough: bar.classList.contains('site-header--transparent'),
          } : { visible: location.pathname.startsWith('/admin') || location.pathname === '/login', missing: true },
          applicationError: /application error|internal server error/i.test(document.body.innerText),
        };
      })()`);
    const auditResult = { route, ok: true, ...routeResult };
    if (mobileMenuInteractionRoutes.has(normaliseRoute(route))) {
      const mobileMenu = await evaluate(`(async () => {
          const details = document.querySelector('.mobile-menu');
          const trigger = details?.querySelector(':scope > summary');
          const panel = details?.querySelector('.nv-mobile-panel');
          if (!details || !trigger || !panel) return { passed: false, error: 'Mobile menu controls were not found.' };

          trigger.focus();
          const triggerFocusable = document.activeElement === trigger;
          trigger.click();
          await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));

          const panelStyle = getComputedStyle(panel);
          const panelRect = panel.getBoundingClientRect();
          const firstControl = panel.querySelector('.nv-mobile-row > summary, .nv-mobile-extras a[href]');
          firstControl?.focus();
          const firstControlFocusable = !!firstControl && document.activeElement === firstControl;
          const panelVisible = details.open
            && panelStyle.display !== 'none'
            && panelStyle.visibility !== 'hidden'
            && Number(panelStyle.opacity) > 0
            && panelRect.width > 1
            && panelRect.height > 1;
          const panelOverflowPx = Math.max(0, panel.scrollWidth - panel.clientWidth);
          const pageOverflowPx = Math.max(0, document.documentElement.scrollWidth - innerWidth);
          const expanded = trigger.getAttribute('aria-expanded') === 'true';

          document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
          await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
          const closed = !details.open && trigger.getAttribute('aria-expanded') === 'false';
          const focusRestored = document.activeElement === trigger;
          const result = {
            triggerFocusable,
            expanded,
            panelVisible,
            firstControlFocusable,
            panelOverflowPx,
            pageOverflowPx,
            closed,
            focusRestored,
          };
          return {
            ...result,
            passed: triggerFocusable && expanded && panelVisible && firstControlFocusable
              && panelOverflowPx <= 1 && pageOverflowPx <= 1 && closed && focusRestored,
          };
        })()`, { awaitPromise: true });
      auditResult.mobileMenu = mobileMenu;
      interactions.push({ route, ...mobileMenu });
    }
    if (screenshotDirectory && screenshotRouteSet.has(normaliseRoute(route))) {
      const capture = await captureRouteScreenshot(url, route);
      const screenshotPath = resolve(screenshotDirectory, screenshotFileName(route));
      await writeFile(screenshotPath, Buffer.from(capture.data, "base64"));
      auditResult.screenshot = screenshotPath;
      screenshots.push({ route, path: screenshotPath });
    }
    results.push(auditResult);
  } catch (error) {
    results.push({ route, ok: false, error: error instanceof Error ? error.message : String(error) });
  }
}

const failures = results.filter((item) => !item.ok || item.applicationError || item.status >= 400 || item.overflowPx > 1 || item.header?.visible === false || item.mobileMenu?.passed === false);
const capturedRouteSet = new Set(screenshots.map(({ route }) => normaliseRoute(route)));
const missingScreenshots = screenshotDirectory
  ? representativeScreenshotRoutes.filter((route) => !capturedRouteSet.has(normaliseRoute(route)))
  : [];
const report = {
  generatedAt: new Date().toISOString(),
  baseUrl: baseUrl.href,
  viewport,
  emulatedMedia: { prefersReducedMotion: "reduce" },
  screenshotDirectory,
  screenshots,
  interactions,
  missingScreenshots,
  totalRoutes: results.length,
  passedRoutes: results.length - failures.length,
  failedRoutes: failures.length,
  failures,
  results,
};
await mkdir(dirname(outputPath), { recursive: true });
await writeFile(outputPath, `${JSON.stringify(report, null, 2)}\n`, "utf8");
console.log(`Mobile route audit: ${report.passedRoutes}/${report.totalRoutes} passed; ${report.failedRoutes} failed.`);
for (const failure of failures) console.log(`- ${failure.route}: ${failure.error || `status ${failure.status}, overflow ${failure.overflowPx}px${failure.header?.visible === false ? `, top bar not visible (${JSON.stringify(failure.header)})` : ""}`}`);
if (screenshotDirectory) {
  console.log(`Mobile screenshots: ${screenshots.length}/${representativeScreenshotRoutes.length} captured in ${screenshotDirectory}.`);
  for (const route of missingScreenshots) console.log(`- Missing screenshot route: ${route}`);
}

ws.close();
chrome.kill();
await rm(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
if (failures.length || missingScreenshots.length) process.exitCode = 1;
