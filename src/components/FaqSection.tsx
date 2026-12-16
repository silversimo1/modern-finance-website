import { ChevronDown } from 'lucide-react';

export interface Faq {
  q: string;
  a: string;
}

export function FaqSection({ faqs, title = 'Frequently asked questions' }: { faqs: Faq[]; title?: string }) {
  return (
    <section className="mx-auto max-w-3xl px-4 py-14 sm:px-6" aria-label="Frequently asked questions">
      <h2 className="font-display text-2xl font-bold text-ink-900 dark:text-white sm:text-3xl">
        {title}
      </h2>
      <div className="mt-6 space-y-3">
        {faqs.map((f) => (
          <details
            key={f.q}
            className="card group px-5 py-4 [&_summary::-webkit-details-marker]:hidden"
          >
            <summary className="flex cursor-pointer items-center justify-between gap-4 font-semibold text-ink-900 dark:text-white">
              {f.q}
              <ChevronDown
                size={18}
                className="shrink-0 text-slate-400 transition-transform duration-200 group-open:rotate-180"
              />
            </summary>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
