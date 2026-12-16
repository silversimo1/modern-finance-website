import { useState } from 'react';
import { Mail, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import { subscribeToNewsletter } from '@/lib/supabase';

export function NewsletterSignup({ compact = false }: { compact?: boolean }) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus('loading');
    const result = await subscribeToNewsletter(email);
    if (result.ok) {
      setStatus('success');
      setMessage("You're in! Watch your inbox for practical money tips.");
    } else {
      setStatus('error');
      setMessage(result.error ?? 'Something went wrong. Please try again.');
    }
  }

  return (
    <section
      className={compact ? '' : 'mx-auto max-w-6xl px-4 py-14 sm:px-6'}
      aria-label="Newsletter signup"
    >
      <div className="rounded-3xl bg-ink-900 px-6 py-10 text-center sm:px-12">
        <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-brand-500/20 text-brand-300">
          <Mail size={22} />
        </span>
        <h2 className="mt-4 font-display text-2xl font-bold text-white sm:text-3xl">
          Get one practical money tip per week
        </h2>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-slate-300">
          Short, useful, and free. No spam, no selling your data — unsubscribe anytime.
        </p>
        {status === 'success' ? (
          <p className="mx-auto mt-6 flex max-w-md items-center justify-center gap-2 rounded-full bg-brand-500/15 px-5 py-3 text-sm font-semibold text-brand-300">
            <CheckCircle2 size={18} />
            {message}
          </p>
        ) : (
          <form onSubmit={handleSubmit} className="mx-auto mt-6 flex max-w-md flex-col gap-3 sm:flex-row">
            <label htmlFor="newsletter-email" className="sr-only">
              Email address
            </label>
            <input
              id="newsletter-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full rounded-full border border-white/15 bg-white/10 px-5 py-3 text-sm text-white placeholder-slate-400 outline-none transition-colors focus:border-brand-400"
            />
            <button
              type="submit"
              disabled={status === 'loading'}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-500 px-6 py-3 text-sm font-bold text-white transition-all hover:bg-brand-400 disabled:opacity-60"
            >
              {status === 'loading' && <Loader2 size={16} className="animate-spin" />}
              Subscribe
            </button>
          </form>
        )}
        {status === 'error' && (
          <p className="mx-auto mt-3 flex max-w-md items-center justify-center gap-2 text-sm text-accent-300">
            <AlertCircle size={16} />
            {message}
          </p>
        )}
      </div>
    </section>
  );
}
