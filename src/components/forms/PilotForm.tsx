"use client";

import { useState, type FormEvent } from "react";
import { Loader2, CheckCircle2, AlertTriangle } from "lucide-react";

type Status = "idle" | "submitting" | "success" | "error";

const inputClass =
  "w-full rounded-lg border border-line bg-white px-4 py-2.5 text-sm text-ink placeholder:text-slate/50 focus-ring";
const labelClass = "mb-1.5 block text-sm font-medium text-ink";

const INSTITUTION_TYPES = [
  "Independent school",
  "New school (pre-opening)",
  "School group",
  "Other institution",
];

const TIMELINES = [
  "Immediate need",
  "Within 3 months",
  "Within 6–12 months",
  "Exploring options",
];

export default function PilotForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState<string>("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "submitting") return;
    setStatus("submitting");
    setErrorMessage("");

    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = {
      ...Object.fromEntries(formData.entries()),
      consent: formData.get("consent") === "on",
    };

    try {
      const response = await fetch("/api/pilot", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await response.json();

      if (!response.ok) {
        setErrorMessage(result.message || "Something went wrong. Please try again.");
        setStatus("error");
        return;
      }

      setStatus("success");
      form.reset();
    } catch {
      setErrorMessage("We couldn't send your submission. Please try again.");
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div
        role="status"
        className="flex items-start gap-3 rounded-2xl border border-teal/30 bg-teal/5 p-6"
      >
        <CheckCircle2 size={22} className="mt-0.5 shrink-0 text-teal" aria-hidden="true" />
        <div>
          <p className="font-display text-lg font-medium text-ink">Interest received</p>
          <p className="mt-1 text-sm text-slate">
            Thank you for your interest in the UniformDirect pilot programme.
            We will be in touch to arrange an introductory call.
          </p>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      <div className="hidden" aria-hidden="true">
        <label htmlFor="pilot-company">Company</label>
        <input type="text" id="pilot-company" name="company" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="fullName" className={labelClass}>
            Full name
          </label>
          <input id="fullName" name="fullName" type="text" required className={inputClass} />
        </div>
        <div>
          <label htmlFor="workEmail" className={labelClass}>
            Work email
          </label>
          <input id="workEmail" name="workEmail" type="email" required className={inputClass} />
        </div>
        <div>
          <label htmlFor="institutionName" className={labelClass}>
            Institution name
          </label>
          <input id="institutionName" name="institutionName" type="text" required className={inputClass} />
        </div>
        <div>
          <label htmlFor="role" className={labelClass}>
            Role
          </label>
          <input id="role" name="role" type="text" required className={inputClass} />
        </div>
        <div>
          <label htmlFor="country" className={labelClass}>
            Country
          </label>
          <input id="country" name="country" type="text" required className={inputClass} />
        </div>
        <div>
          <label htmlFor="city" className={labelClass}>
            City
          </label>
          <input id="city" name="city" type="text" required className={inputClass} />
        </div>
        <div>
          <label htmlFor="institutionType" className={labelClass}>
            Institution type
          </label>
          <select id="institutionType" name="institutionType" required defaultValue="" className={inputClass}>
            <option value="" disabled>
              Select an option
            </option>
            {INSTITUTION_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="population" className={labelClass}>
            Approximate student or employee population
          </label>
          <input id="population" name="population" type="text" required className={inputClass} placeholder="e.g. 450" />
        </div>
      </div>

      <div>
        <label htmlFor="currentArrangement" className={labelClass}>
          Current uniform arrangement
        </label>
        <textarea
          id="currentArrangement"
          name="currentArrangement"
          rows={3}
          required
          className={inputClass}
        />
      </div>

      <div>
        <label htmlFor="biggestChallenge" className={labelClass}>
          Biggest uniform challenge
        </label>
        <textarea
          id="biggestChallenge"
          name="biggestChallenge"
          rows={3}
          required
          className={inputClass}
        />
      </div>

      <div>
        <label htmlFor="reviewTimeline" className={labelClass}>
          Supplier review timeline
        </label>
        <select id="reviewTimeline" name="reviewTimeline" required defaultValue="" className={inputClass}>
          <option value="" disabled>
            Select an option
          </option>
          {TIMELINES.map((timeline) => (
            <option key={timeline} value={timeline}>
              {timeline}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="message" className={labelClass}>
          Message <span className="font-normal text-slate">(optional)</span>
        </label>
        <textarea id="message" name="message" rows={3} className={inputClass} />
      </div>

      <div className="flex items-start gap-3">
        <input
          id="consent"
          name="consent"
          type="checkbox"
          required
          className="mt-1 h-4 w-4 rounded border-line accent-teal focus-ring"
        />
        <label htmlFor="consent" className="text-sm text-slate">
          I agree that UniformDirect may contact me about my institution&rsquo;s
          uniform programme.
        </label>
      </div>

      {status === "error" && (
        <div role="alert" className="flex items-start gap-2 rounded-lg border border-sand/40 bg-sand/10 p-3">
          <AlertTriangle size={16} className="mt-0.5 shrink-0 text-sand" aria-hidden="true" />
          <p className="text-sm text-ink">{errorMessage}</p>
        </div>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="focus-ring inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-medium text-ivory transition-colors hover:bg-navy disabled:cursor-not-allowed disabled:opacity-60"
      >
        {status === "submitting" && <Loader2 size={16} className="animate-spin" aria-hidden="true" />}
        {status === "submitting" ? "Submitting..." : "Submit Pilot Interest"}
      </button>
    </form>
  );
}
