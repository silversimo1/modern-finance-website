import { Link } from '@/components/Link';
import { ArrowRight } from 'lucide-react';
import type { Route } from '@/lib/router';

export interface RelatedItem {
  to: Route;
  title: string;
  description: string;
}

export function RelatedLinks({ items, title = 'Keep exploring' }: { items: RelatedItem[]; title?: string }) {
  return (
    <section className="mx-auto max-w-6xl px-4 pb-14 sm:px-6" aria-label={title}>
      <h2 className="font-display text-2xl font-bold text-ink-900 dark:text-white">{title}</h2>
      <div className="mt-5 grid gap-4 sm:grid-cols-3">
        {items.map((item) => (
          <Link
            key={item.to}
            to={item.to}
            className="card group flex flex-col p-5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg"
          >
            <h3 className="font-display text-base font-bold text-ink-900 dark:text-white">
              {item.title}
            </h3>
            <p className="mt-1.5 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {item.description}
            </p>
            <span className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-brand-700 transition-all group-hover:gap-2 dark:text-brand-400">
              Open
              <ArrowRight size={15} />
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
