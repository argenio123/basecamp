// Draft translations — to be reviewed by a native speaker.
// Member log-in and sign-up pages (/account/login, /account/signup) in every locale (3 Dec 2026: the pages stayed
// English after a visitor chose another language). Client-safe: used by Server and Client Components.
// The dictionary languages come from src/i18n/locales/<locale>/ui.json through withDictLocales().
import type { Locale } from "../config";
import { withDictLocales } from "../dicts";

const en = {
  meta: {
    login: { title: "Member log in", description: "Log in to your BaseCamp CamSur member account to request sessions, send inquiries, book, and purchase." },
    signup: { title: "Create a member account", description: "Create a free BaseCamp CamSur member account to request sessions, send inquiries, book, and purchase." },
  },
  shell: {
    eyebrowLogin: "Member's login",
    eyebrowSignup: "Create your account",
    title: "Train first. Train better.",
    lead: "Log in to your member account, or create one in a minute. Members request sessions first, lock in early rates, and hear about opening before anyone else.",
    benefits: [
      { title: "Request in a few taps", body: "Classes, appointments, and camp places." },
      { title: "Early-member rates", body: "Lock in membership pricing before opening." },
      { title: "Priority access", body: "First in line for camps and events." },
      { title: "Opening news first", body: "Build updates and launch dates before anyone else." },
    ],
    help: "Need help with your account?",
    call: "Call",
    orEmail: "or email",
    emailOnly: "Email",
    plansEyebrow: "Membership plans",
    plansTitle: "Pick your plan.",
    plansBody: "Every plan is monthly. Create your account above, then choose the plan that fits how often you train.",
    plansCta: "Sign up to join",
  },
  card: {
    tabsAria: "Member account",
    login: "Log in",
    signup: "Sign up",
    welcome: "Welcome back.",
    join: "Join BaseCamp.",
    loginSub: "Log in to manage your requests, bookings, and membership.",
    signupSub: "It's free and takes a minute.",
    loading: "Loading…",
  },
  form: {
    firstName: "First name",
    lastName: "Last name",
    email: "Email address",
    phone: "Mobile number (optional)",
    password: "Password",
    newPassword: "New password (8+ characters)",
    confirm: "Confirm password",
    terms: "I'm 18+ and agree that BaseCamp CamSur stores my account details to handle my requests, bookings, and purchases.",
    wait: "Please wait…",
    forgot: "Forgot password?",
    resetSubject: "Reset my BaseCamp password",
    newHere: "New to BaseCamp?",
    haveAccount: "Already have an account?",
    create: "Create an account",
    showPassword: "Show password",
    hidePassword: "Hide password",
  },
  /** Server-action messages (src/lib/members/actions.ts, types.ts), keyed by the English text. */
  messages: {
    "Please check the highlighted fields.": "Please check the highlighted fields.",
    "Please confirm you're 18 or older and accept to create your account.": "Please confirm you're 18 or older and accept to create your account.",
    "Member accounts aren't available right now. Please email basecampcamsur@gmail.com.": "Member accounts aren't available right now. Please email basecampcamsur@gmail.com.",
    "Too many attempts. Please try again in a few minutes.": "Too many attempts. Please try again in a few minutes.",
    "Enter your first name.": "Enter your first name.",
    "Use 80 characters or fewer.": "Use 80 characters or fewer.",
    "Use 40 characters or fewer.": "Use 40 characters or fewer.",
    "Enter a valid email address.": "Enter a valid email address.",
    "Use at least 8 characters.": "Use at least 8 characters.",
    "Passwords don't match.": "Passwords don't match.",
    "An account with this email already exists. Log in instead.": "An account with this email already exists. Log in instead.",
    "Already registered.": "Already registered.",
    "We couldn't create your account just now. Please try again.": "We couldn't create your account just now. Please try again.",
    "Enter your email and password.": "Enter your email and password.",
    "Email or password is incorrect.": "Email or password is incorrect.",
  } as Record<string, string>,
};

export type AuthUi = typeof en;

const fil: AuthUi = {
  meta: {
    login: { title: "Mag-log in bilang member", description: "Mag-log in sa iyong BaseCamp CamSur member account para mag-request ng session, magpadala ng inquiry, mag-book at bumili." },
    signup: { title: "Gumawa ng member account", description: "Gumawa ng libreng BaseCamp CamSur member account para mag-request ng session, magpadala ng inquiry, mag-book at bumili." },
  },
  shell: {
    eyebrowLogin: "Log in ng member",
    eyebrowSignup: "Gumawa ng account",
    title: "Mag-train muna. Mag-train nang mas mahusay.",
    lead: "Mag-log in sa iyong member account, o gumawa ng isa sa loob ng isang minuto. Unang nakaka-request ng session ang mga member, naka-lock ang early rates nila, at sila ang unang nakakaalam ng opening.",
    benefits: [
      { title: "Mag-request sa ilang tap", body: "Mga class, appointment at slot sa camp." },
      { title: "Early-member rates", body: "I-lock ang presyo ng membership bago magbukas." },
      { title: "Priority access", body: "Una sa pila para sa mga camp at event." },
      { title: "Unang balita sa opening", body: "Mga update sa pagtatayo at petsa ng launch bago ang iba." },
    ],
    help: "Kailangan ng tulong sa account mo?",
    call: "Tumawag sa",
    orEmail: "o mag-email sa",
    emailOnly: "Mag-email sa",
    plansEyebrow: "Mga membership plan",
    plansTitle: "Piliin ang plan mo.",
    plansBody: "Buwanan ang bawat plan. Gumawa muna ng account sa itaas, saka piliin ang plan na bagay sa dalas ng training mo.",
    plansCta: "Mag-sign up para sumali",
  },
  card: {
    tabsAria: "Member account",
    login: "Mag-log in",
    signup: "Mag-sign up",
    welcome: "Welcome back.",
    join: "Sumali sa BaseCamp.",
    loginSub: "Mag-log in para pamahalaan ang mga request, booking at membership mo.",
    signupSub: "Libre ito at isang minuto lang.",
    loading: "Naglo-load…",
  },
  form: {
    firstName: "Pangalan",
    lastName: "Apelyido",
    email: "Email address",
    phone: "Mobile number (opsyonal)",
    password: "Password",
    newPassword: "Bagong password (8+ character)",
    confirm: "Kumpirmahin ang password",
    terms: "18+ na ako at pumapayag akong itago ng BaseCamp CamSur ang account details ko para maasikaso ang mga request, booking at pagbili ko.",
    wait: "Sandali lang…",
    forgot: "Nakalimutan ang password?",
    resetSubject: "I-reset ang BaseCamp password ko",
    newHere: "Bago sa BaseCamp?",
    haveAccount: "May account ka na?",
    create: "Gumawa ng account",
    showPassword: "Ipakita ang password",
    hidePassword: "Itago ang password",
  },
  messages: {
    "Please check the highlighted fields.": "Pakitingnan ang mga naka-highlight na field.",
    "Please confirm you're 18 or older and accept to create your account.": "Pakikumpirma na 18 taong gulang ka na o higit pa at pumayag para magawa ang account mo.",
    "Member accounts aren't available right now. Please email basecampcamsur@gmail.com.": "Hindi pa available ang member accounts ngayon. Mag-email sa basecampcamsur@gmail.com.",
    "Too many attempts. Please try again in a few minutes.": "Masyadong maraming subok. Subukan ulit pagkalipas ng ilang minuto.",
    "Enter your first name.": "Ilagay ang pangalan mo.",
    "Use 80 characters or fewer.": "Hanggang 80 character lang.",
    "Use 40 characters or fewer.": "Hanggang 40 character lang.",
    "Enter a valid email address.": "Maglagay ng tamang email address.",
    "Use at least 8 characters.": "Gumamit ng hindi bababa sa 8 character.",
    "Passwords don't match.": "Hindi magkatugma ang mga password.",
    "An account with this email already exists. Log in instead.": "May account na gamit ang email na ito. Mag-log in na lang.",
    "Already registered.": "Naka-register na.",
    "We couldn't create your account just now. Please try again.": "Hindi namin nagawa ang account mo ngayon. Subukan ulit.",
    "Enter your email and password.": "Ilagay ang email at password mo.",
    "Email or password is incorrect.": "Mali ang email o password.",
  },
};

/** The log-in / sign-up strings for every locale. */
export const AUTH_UI: Record<Locale, AuthUi> = withDictLocales({ en, fil });

/** A server-action message in the page's language (unchanged when unknown). */
export const authMessage = (ui: AuthUi, message: string) => ui.messages[message] ?? message;
