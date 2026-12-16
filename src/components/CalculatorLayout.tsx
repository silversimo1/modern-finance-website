import type { ReactNode } from 'react';

interface CalculatorLayoutProps {
  eyebrow: string;
  title: string;
  description: string;
  inputs: ReactNode;
  children: ReactNode;
}

export function CalculatorLayout({ eyebrow, title, description, inputs, children }: CalculatorLayoutProps) {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      <div className="max-w-2xl">
        <p className="section-eyebrow">{eyebrow}</p>
        <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink-900 dark:text-white sm:text-4xl">
          {title}
        </h1>
        <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
          {description}
        </p>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-5">
        <section className="card p-6 lg:col-span-2" aria-label="Calculator inputs">
          {inputs}
        </section>
        <section className="space-y-6 lg:col-span-3" aria-label="Results">
          {children}
        </section>
      </div>
    </div>
  );
}
