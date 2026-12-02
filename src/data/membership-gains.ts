import type { Gain } from "@/components/programs/GainList";

// "What you gain" rows for the Membership pages (same open/close rows as the class pages). Figures follow the
// pricing deck in src/content/defaults.ts; keep them in step when prices change.
export const MEMBERSHIP_GAINS: Readonly<Record<string, readonly Gain[]>> = {
  "/membership": [
    { title: "Scheduled classes every week", detail: "Athlete and Premium include scheduled group classes; the final timetable and coaching line-up remain TBC." },
    { title: "Open gym on your schedule", detail: "Every tier includes unlimited open-gym access during staffed hours, so you can train between classes." },
    { title: "Launch recovery included", detail: "Premium adds four monthly credits for launch sauna or ice-bath sessions, plus two guest passes a month. Planned therapies are included only after confirmation." },
  ],
  "/membership/founding": [
    { title: "A lower monthly rate", detail: "30% off for your first six months, limited to the first 100 founding members." },
    { title: "First access", detail: "Priority booking for camps, workshops, and special events before they open to everyone." },
    { title: "A place in the story", detail: "Founding-community recognition and an invitation to the exclusive launch event." },
  ],
  "/membership/launch-promotions": [
    { title: "A founding Athlete rate", detail: "Php 3,150 a month for your first six months against the Php 4,500 standard: 30% off for founding members." },
    { title: "Weekend day access", detail: "A day pass with gym access and one scheduled class when available: Php 650 standard and Php 800 on weekends." },
    { title: "Camp savings", detail: "20% off camps booked at least 60 days ahead." },
  ],
  "/membership/price-guide": [
    { title: "Every price in one place", detail: "Packs, passes, open gym, yoga, recovery, camps, and corporate bookings, each with its starting price." },
    { title: "Pick by how you train", detail: "Locals lean on memberships and class packs; travelers choose day passes, trips, and camps." },
    { title: "Straight to the details", detail: "Every row links to its full price page, so you can compare options in a click." },
  ],
  "/about/faq": [
    { title: "Clear answers before you join", detail: "Packs, passes, freezes, cancellations, and the founding offer, explained in plain terms." },
    { title: "Know what's coming", detail: "What the member platform will add: online sign-up, bookings with waitlists, and automated billing." },
    { title: "A real person when you need one", detail: "Anything not covered here, the BaseCamp CamSur team will answer directly." },
  ],
};
