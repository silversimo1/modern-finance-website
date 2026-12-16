import { Link } from '@/components/Link';
import { useSeo } from '@/lib/seo';
import { SITE_URL } from '@/lib/router';
import { BLOG_POSTS } from '@/data/blog';
import { NewsletterSignup } from '@/components/NewsletterSignup';
import { ArrowRight, Calendar, Clock } from 'lucide-react';

export function BlogIndexPage() {
  useSeo({
    title: 'FinCalc Blog — Money Guides That Skip the Jargon',
    description:
      'In-depth guides on compound interest, FIRE, retirement planning, buying vs renting, and emergency funds. Practical, jargon-free, and free to read.',
    path: '/blog',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Blog',
      name: 'FinCalc Blog',
      url: `${SITE_URL}/blog`,
      blogPost: BLOG_POSTS.map((p) => ({
        '@type': 'BlogPosting',
        headline: p.title,
        url: `${SITE_URL}${p.route}`,
        datePublished: p.datePublished,
      })),
    },
  });

  return (
    <>
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <p className="section-eyebrow">The FinCalc blog</p>
        <h1 className="mt-2 max-w-2xl font-display text-3xl font-bold tracking-tight text-ink-900 dark:text-white sm:text-4xl">
          Money guides that skip the jargon
        </h1>
        <p className="mt-3 max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
          Deep, practical explainers on the questions that matter — compounding, early
          retirement, housing, and the safety net that makes it all possible.
        </p>

        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {BLOG_POSTS.map((post) => (
            <article key={post.slug} className="card flex flex-col p-6 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg">
              <div className="flex items-center gap-3 text-xs">
                <span className="rounded-full bg-brand-50 px-2.5 py-1 font-bold text-brand-700 dark:bg-brand-950 dark:text-brand-300">
                  {post.category}
                </span>
                <span className="flex items-center gap-1 text-slate-400 dark:text-slate-500">
                  <Calendar size={12} />
                  {new Date(post.datePublished).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
                </span>
                <span className="flex items-center gap-1 text-slate-400 dark:text-slate-500">
                  <Clock size={12} />
                  {post.readMinutes} min read
                </span>
              </div>
              <h2 className="mt-3 font-display text-xl font-bold leading-snug text-ink-900 dark:text-white">
                {post.title}
              </h2>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {post.description}
              </p>
              <Link
                to={post.route}
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-brand-700 transition-all hover:gap-2.5 dark:text-brand-400"
              >
                Read the guide
                <ArrowRight size={16} />
              </Link>
            </article>
          ))}
        </div>
      </div>
      <NewsletterSignup />
    </>
  );
}
