// Log-in, sign-up and password reset, through the real Server Actions and the member store (temporary folder).
import { beforeEach, describe, expect, it } from "vitest";
import { form, jar, nextIp, redirectOf } from "./next-mocks";
import { logIn, signUp } from "@/lib/members/actions";
import { requestPasswordReset, resetPassword } from "@/lib/members/reset-actions";
import { findMemberByEmail, passwordMatches } from "@/lib/members/store";
import { MEMBER_COOKIE, verifyMemberSession } from "@/lib/members/token";
import { INITIAL_AUTH_RESULT } from "@/lib/members/types";

const idle = INITIAL_AUTH_RESULT;
const signupFields = (email: string, extra: Record<string, string> = {}) =>
  form({ firstName: "Ana", lastName: "Reyes", email, phone: "", password: "strongpass1", confirm: "strongpass1", terms: "on", next: "/account", ...extra });

beforeEach(() => { jar.clear(); nextIp(); });

describe("sign-up", () => {
  it("creates the account, logs the member in and goes to next", async () => {
    const to = await redirectOf(() => signUp(idle, signupFields("ana@example.com", { next: "/ko/account" })));
    expect(to).toBe("/ko/account");
    const member = await findMemberByEmail("ANA@example.com");
    expect(member?.firstName).toBe("Ana");
    expect(member?.passwordHash).not.toContain("strongpass1");
    expect(verifyMemberSession(jar.get(MEMBER_COOKIE) ?? "", Date.now())).toBe(member?.id);
  });

  it("refuses an email that already has an account", async () => {
    await redirectOf(() => signUp(idle, signupFields("dup@example.com")));
    nextIp();
    const again = await signUp(idle, signupFields("dup@example.com"));
    expect(again.status).toBe("error");
    expect(again.fieldErrors?.email).toBe("Already registered.");
  });

  it("checks the 18+ box, password length and confirmation", async () => {
    const r = await signUp(idle, signupFields("x@example.com", { terms: "", password: "short", confirm: "other" }));
    expect(r.status).toBe("error");
    expect(Object.keys(r.fieldErrors ?? {}).sort()).toEqual(["confirm", "password", "terms"]);
  });

  it("only redirects to same-site paths", async () => {
    const to = await redirectOf(() => signUp(idle, signupFields("safe@example.com", { next: "https://evil.example" })));
    expect(to).toBe("/");
  });
});

describe("log-in", () => {
  beforeEach(async () => {
    if (!(await findMemberByEmail("login@example.com"))) await redirectOf(() => signUp(idle, signupFields("login@example.com")));
    jar.clear();
    nextIp();
  });

  it("logs in with the right password", async () => {
    const to = await redirectOf(() => logIn(idle, form({ email: "login@example.com", password: "strongpass1", next: "/ja/account" })));
    expect(to).toBe("/ja/account");
    expect(jar.get(MEMBER_COOKIE)).toBeTruthy();
  });

  it("gives the same message for a wrong password and an unknown email", async () => {
    const wrong = await logIn(idle, form({ email: "login@example.com", password: "nope-nope" }));
    const unknown = await logIn(idle, form({ email: "nobody@example.com", password: "strongpass1" }));
    expect(wrong.message).toBe("Email or password is incorrect.");
    expect(unknown.message).toBe(wrong.message);
    expect(jar.get(MEMBER_COOKIE)).toBeUndefined();
  });
});

describe("password reset", () => {
  it("answers the same for an unknown email (no account lookup leak)", async () => {
    const r = await requestPasswordReset({ status: "idle", message: "" }, form({ email: "ghost@example.com", locale: "en" }));
    expect(r.sentTo).toBe("ghost@example.com");
    expect(r.devLink).toBeUndefined();
  });

  it("emails a link that sets a new password once", async () => {
    await redirectOf(() => signUp(idle, signupFields("reset@example.com")));
    nextIp();
    const r = await requestPasswordReset({ status: "idle", message: "" }, form({ email: "reset@example.com", locale: "ko" }));
    // No email service in tests: development mode returns the link instead of sending it.
    expect(r.devLink).toMatch(/\/ko\/account\/reset-password\?token=r1\./);
    const token = new URL(r.devLink!).searchParams.get("token")!;

    jar.clear();
    const to = await redirectOf(() => resetPassword(idle, form({ token, password: "brandnew22", confirm: "brandnew22", locale: "ko" })));
    expect(to).toBe("/ko/account");
    const member = await findMemberByEmail("reset@example.com");
    expect(await passwordMatches("brandnew22", member!.passwordHash)).toBe(true);
    expect(jar.get(MEMBER_COOKIE)).toBeTruthy();

    // The same link cannot be used twice.
    const again = await resetPassword(idle, form({ token, password: "another333", confirm: "another333" }));
    expect(again.message).toBe("This link has expired or was already used. Ask for a new one.");
  });

  it("refuses a forged link", async () => {
    const r = await resetPassword(idle, form({ token: "r1.abcdefgh-1234.99999999999999.AAAAAAAAAAAAAAAA.forged", password: "brandnew22", confirm: "brandnew22" }));
    expect(r.status).toBe("error");
  });
});
