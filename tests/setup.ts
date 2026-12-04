import "./next-mocks";
// Runs before every test file: a fresh temporary data folder (members, bookings, payments, leads) and a fixed member
// secret, and no cloud storage, so tests never touch .data/ or a real database.
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";

process.env.BASECAMP_DATA_DIR = mkdtempSync(path.join(tmpdir(), "basecamp-test-"));
process.env.MEMBER_SESSION_SECRET = "test-secret-".padEnd(48, "x");
for (const key of ["KV_REST_API_URL", "KV_REST_API_TOKEN", "UPSTASH_REDIS_REST_URL", "UPSTASH_REDIS_REST_TOKEN", "VERCEL", "MEMBER_DEMO_EMAIL", "MEMBER_DEMO_PASSWORD", "BOOKING_TEST_PAYMENTS", "RESEND_API_KEY", "EMAIL_FROM", "NEXT_PUBLIC_SITE_URL"]) {
  delete process.env[key];
}
