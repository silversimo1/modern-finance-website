import { useState } from 'react';
import { useSeo } from '@/lib/seo';
import { Mail, MessageSquare, Clock } from 'lucide-react';
import { supabase } from '@/lib/supabase';

export function ContactPage() {
  useSeo({
    title: 'Contact FinCalc — We Read Everything',
    description:
      'Questions, corrections, feedback or partnership inquiries — get in touch with the FinCalc team. We read every message.',
    path: '/contact',
  });

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Feedback');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'sent' | 'error'>('idle');

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus('loading');
    const { error } = await supabase.from('contact_messages').insert({ name, email, topic, message });
    if (error) {
      setStatus('error');
    } else {
      setStatus('sent');
    }
  }

  return (
    <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
      <p className="section-eyebrow">Contact</p>
      <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink-900 dark:text-white sm:text-4xl">
        We read everything
      </h1>
      <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
        Spot a bug, disagree with our math, or want to partner? Tell us. Feedback genuinely
        shapes what gets built next.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        {[
          { icon: Mail, title: 'Email', body: 'hello@fincalc.example.com' },
          { icon: MessageSquare, title: 'Corrections', body: 'Found an error? Priority queue.' },
          { icon: Clock, title: 'Response time', body: 'Usually within 2 business days' },
        ].map((c) => (
          <div key={c.title} className="card p-5">
            <c.icon size={20} className="text-brand-600 dark:text-brand-400" />
            <h2 className="mt-2 text-sm font-bold text-ink-900 dark:text-white">{c.title}</h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{c.body}</p>
          </div>
        ))}
      </div>

      <div className="card mt-8 p-6 sm:p-8">
        {status === 'sent' ? (
          <div className="py-8 text-center">
            <p className="font-display text-xl font-bold text-ink-900 dark:text-white">Message sent</p>
            <p className="mx-auto mt-2 max-w-sm text-sm text-slate-600 dark:text-slate-300">
              Thanks for reaching out — we'll reply to {email} within two business days.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="c-name" className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">Name</label>
                <input id="c-name" required value={name} onChange={(e) => setName(e.target.value)} className="input" />
              </div>
              <div>
                <label htmlFor="c-email" className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">Email</label>
                <input id="c-email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="input" />
              </div>
            </div>
            <div>
              <label htmlFor="c-topic" className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">Topic</label>
              <select id="c-topic" value={topic} onChange={(e) => setTopic(e.target.value)} className="input">
                <option>Feedback</option>
                <option>Bug report</option>
                <option>Correction</option>
                <option>Partnership / advertising</option>
                <option>Other</option>
              </select>
            </div>
            <div>
              <label htmlFor="c-msg" className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">Message</label>
              <textarea id="c-msg" required rows={5} value={message} onChange={(e) => setMessage(e.target.value)} className="input !rounded-xl" />
            </div>
            {status === 'error' && (
              <p className="text-sm font-medium text-rose-600 dark:text-rose-400">
                Something went wrong sending your message. Please try again or email us directly.
              </p>
            )}
            <button type="submit" disabled={status === 'loading'} className="btn-primary w-full sm:w-auto disabled:opacity-60">
              {status === 'loading' ? 'Sending…' : 'Send message'}
            </button>
          </form>
        )}
      </div>
    </article>
  );
}
