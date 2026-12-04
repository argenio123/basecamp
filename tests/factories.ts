// Small builders for test records (payments, bookings, site content).
import { randomUUID } from "node:crypto";
import { DEFAULT_CONTENT } from "@/content/defaults";
import type { SiteContent } from "@/content/types";
import type { Booking } from "@/lib/bookings/types";
import type { Payment } from "@/lib/payments/types";

export function payment(over: Partial<Payment> = {}): Payment {
  return {
    id: randomUUID(), memberId: "member-0001", email: "a@example.com", name: "Ana Reyes", itemId: "athlete", itemName: "Athlete",
    groupTitle: "Memberships", kind: "membership", amount: 315000, currency: "PHP", deposit: false, status: "paid", test: false,
    createdAt: new Date().toISOString(), ...over,
  };
}

export function booking(over: Partial<Booking> = {}): Booking {
  const start = new Date(Date.now() + 3 * 86_400_000);
  return {
    id: randomUUID(), slotId: "slot-1", date: start.toISOString().slice(0, 10), title: "Station class", time: "6:00 AM",
    startAt: start.toISOString(), memberId: "member-0001", name: "Ana Reyes", email: "a@example.com", status: "held", via: "payment",
    amount: 45000, createdAt: new Date().toISOString(), holdExpiresAt: new Date(Date.now() + 15 * 60_000).toISOString(), ...over,
  };
}

/** The built-in content with founding-offer settings changed. */
export function content(founding: Partial<SiteContent["settings"]["founding"]> = {}): SiteContent {
  const c = structuredClone(DEFAULT_CONTENT);
  c.settings.founding = { ...c.settings.founding, ...founding };
  return c;
}
