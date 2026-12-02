"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, type ReactNode } from "react";
import InterestForm, { type InquiryTopics, type ProgrammeOption } from "@/components/forms/InterestForm";

// Reads ?program=, ?interest= and ?enquiry= on the client so /contact stays prerendered.
// Render inside <Suspense> (03-api-reference/04-functions/use-search-params.md).
// An ?interest= value that is a class or programme slug (e.g. ?interest=sled-push) selects it, as ?program= does.
// ?team=, ?duration= and ?objective= (the corporate configurator's "Send this brief") prefill the message box.
// `anchorId` is the form section: a link that preselects something scrolls to it.
const BRIEF_PARAMS = ["team", "duration", "objective"] as const;

export default function ProgramInterestForm({ programmes, topics, replyPromise, anchorId }: {
  programmes: ProgrammeOption[]; topics?: InquiryTopics; replyPromise?: ReactNode; anchorId?: string;
}) {
  const params = useSearchParams();
  const rawInterests = params.getAll("interest").flatMap((v) => v.split(",")).map((v) => v.trim()).filter(Boolean);
  const program = params.get("program") ?? rawInterests.find((v) => programmes.some((p) => p.slug === v));
  const interests = rawInterests.filter((v) => v !== program);
  const enquiry = params.get("enquiry");
  const brief = BRIEF_PARAMS.map((name) => (params.get(name) ?? "").trim().slice(0, 120)).filter(Boolean).join(" · ");
  const key = params.toString();
  const preselects = Boolean(program || interests.length || enquiry);

  useEffect(() => {
    if (!anchorId || !preselects || window.location.hash) return;
    // After the navigation's own scroll to the top, so the visitor lands on the form that was opened for them.
    const frame = requestAnimationFrame(() => document.getElementById(anchorId)?.scrollIntoView({ block: "start" }));
    return () => cancelAnimationFrame(frame);
  }, [anchorId, preselects, key]);

  return (
    <InterestForm
      key={key}
      programmes={programmes}
      program={program ?? undefined}
      interests={interests}
      enquiry={enquiry ?? undefined}
      brief={brief || undefined}
      topics={topics}
      replyPromise={replyPromise}
    />
  );
}
