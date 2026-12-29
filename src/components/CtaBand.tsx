"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useBooking } from "./BookingProvider";

interface CtaBandProps {
  heading?: string;
  description?: string;
  buttonLabel?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
}

export function CtaBand({
  heading = "Your next stage starts here.",
  description = "Let’s build a stronger, smarter and more scalable business.",
  buttonLabel = "Schedule a Consultation",
  secondaryHref,
  secondaryLabel,
}: CtaBandProps) {
  const { openBooking } = useBooking();

  return (
    <section className="border-t border-[#E5E5E5] bg-white px-6 py-20 sm:py-24">
      <div className="relative mx-auto max-w-6xl overflow-hidden border border-[#0A0A0A] bg-[#0A0A0A] px-8 py-14 text-white sm:px-14 sm:py-20">
        {/* Crisp architectural hairline grid on obsidian */}
        <div
          aria-hidden="true"
          className="bg-pg-grid-dark pointer-events-none absolute inset-0"
        />

        {/* Subtle geometric isometric linework accent in the right corner */}
        <svg
          aria-hidden="true"
          viewBox="0 0 280 280"
          className="pointer-events-none absolute -bottom-16 -right-12 h-72 w-72 opacity-15"
        >
          <polygon
            points="140,16 248,78 248,202 140,264 32,202 32,78"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="1.5"
          />
          <polygon
            points="140,54 214,97 214,183 140,226 66,183 66,97"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="1"
          />
          <line x1="32" y1="202" x2="248" y2="78" stroke="#057A55" strokeWidth="2" />
        </svg>

        <div className="relative flex flex-col items-start justify-between gap-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-white/60">
              <span className="h-1.5 w-1.5 rounded-full bg-[#057A55]" aria-hidden="true" />
              Finance · Technology · Growth
            </p>
            <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-[3rem] lg:leading-[1.06]">
              {heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/70 sm:text-lg">
              {description}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={openBooking}
              className="inline-flex cursor-pointer items-center gap-2.5 rounded-[2px] bg-white px-6 py-3.5 text-sm font-medium text-[#0A0A0A] transition-colors hover:bg-[#E5E5E5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              {buttonLabel}
              <ArrowRight className="h-4 w-4 text-[#057A55]" aria-hidden="true" />
            </button>

            {secondaryHref && secondaryLabel && (
              <Link
                href={secondaryHref}
                className="inline-flex items-center gap-2 rounded-[2px] border border-white/25 px-5 py-3.5 text-sm font-medium text-white transition-colors hover:border-white hover:bg-white/5"
              >
                {secondaryLabel}
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
