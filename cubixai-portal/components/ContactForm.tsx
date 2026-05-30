"use client";

import { useState } from "react";
import type { Dictionary } from "@/i18n/dictionaries";

export default function ContactForm({ dict }: { dict: Dictionary }) {
  const f = dict.contact.form;
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // Demo only: no backend wired up yet.
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="flex h-full min-h-[320px] flex-col items-center justify-center rounded-2xl border border-brand-500/30 bg-brand-500/5 p-10 text-center">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-brand-500/20 text-brand-300">
          <svg
            viewBox="0 0 24 24"
            className="h-7 w-7"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="m5 12 4 4L19 7" />
          </svg>
        </div>
        <p className="mt-5 text-lg font-medium text-white">{f.success}</p>
      </div>
    );
  }

  const inputClass =
    "w-full rounded-lg border border-slate-700 bg-slate-900/60 px-4 py-3 text-sm text-white placeholder-slate-500 transition focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500";

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="mb-2 block text-sm font-medium text-slate-300">
            {f.name}
          </label>
          <input
            type="text"
            required
            placeholder={f.namePlaceholder}
            className={inputClass}
          />
        </div>
        <div>
          <label className="mb-2 block text-sm font-medium text-slate-300">
            {f.email}
          </label>
          <input
            type="email"
            required
            placeholder={f.emailPlaceholder}
            className={inputClass}
          />
        </div>
      </div>
      <div>
        <label className="mb-2 block text-sm font-medium text-slate-300">
          {f.company}
        </label>
        <input
          type="text"
          placeholder={f.companyPlaceholder}
          className={inputClass}
        />
      </div>
      <div>
        <label className="mb-2 block text-sm font-medium text-slate-300">
          {f.message}
        </label>
        <textarea
          required
          rows={5}
          placeholder={f.messagePlaceholder}
          className={inputClass}
        />
      </div>
      <button type="submit" className="btn-primary w-full sm:w-auto">
        {f.submit}
      </button>
    </form>
  );
}
