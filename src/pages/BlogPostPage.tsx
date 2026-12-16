import { Link } from '@/components/Link';
import { useSeo, articleJsonLd, breadcrumbJsonLd, faqJsonLd } from '@/lib/seo';
import { getPost, BLOG_POSTS } from '@/data/blog';
import { NewsletterSignup } from '@/components/NewsletterSignup';
import { RelatedLinks } from '@/components/RelatedLinks';
import { FaqSection } from '@/components/FaqSection';
import { Calendar, Clock } from 'lucide-react';

export function BlogPostPage({ slug }: { slug: string }) {
  const post = getPost(`/blog/${slug}`);

  return <BlogPostContent post={post} />;
}

function BlogPostContent({ post }: { post: ReturnType<typeof getPost> }) {
  if (!post) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-24 text-center sm:px-6">
        <h1 className="font-display text-3xl font-bold">Article not found</h1>
        <p className="mt-3 text-slate-600 dark:text-slate-300">
          The article you're looking for doesn't exist.{' '}
          <Link to="/blog" className="font-semibold text-brand-700 hover:underline dark:text-brand-400">
            Browse all guides
          </Link>
        </p>
      </div>
    );
  }

  return <ArticleBody post={post} />;
}

function ArticleBody({ post }: { post: NonNullable<ReturnType<typeof getPost>> }) {
  const jsonLd = [
    articleJsonLd({
      title: post.title,
      description: post.description,
      path: post.route,
      datePublished: post.datePublished,
      author: 'FinCalc',
    }),
    breadcrumbJsonLd([
      { name: 'Home', path: '/' },
      { name: 'Blog', path: '/blog' },
      { name: post.title, path: post.route },
    ]),
    ...(post.faqs ? [faqJsonLd(post.faqs)] : []),
  ];

  useSeo({
    title: post.metaTitle,
    description: post.description,
    path: post.route,
    jsonLd,
    type: 'article',
  });

  const others = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <>
      <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
        <nav aria-label="Breadcrumb" className="text-sm text-slate-500 dark:text-slate-400">
          <Link to="/" className="hover:text-brand-700 dark:hover:text-brand-400">Home</Link>
          <span className="mx-1.5">/</span>
          <Link to="/blog" className="hover:text-brand-700 dark:hover:text-brand-400">Blog</Link>
        </nav>

        <div className="mt-4 flex flex-wrap items-center gap-3 text-xs">
          <span className="rounded-full bg-brand-50 px-2.5 py-1 font-bold text-brand-700 dark:bg-brand-950 dark:text-brand-300">
            {post.category}
          </span>
          <span className="flex items-center gap-1 text-slate-400 dark:text-slate-500">
            <Calendar size={13} />
            Updated {new Date(post.dateModified).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
          </span>
          <span className="flex items-center gap-1 text-slate-400 dark:text-slate-500">
            <Clock size={13} />
            {post.readMinutes} min read
          </span>
        </div>

        <h1 className="mt-4 font-display text-3xl font-extrabold leading-tight tracking-tight text-ink-900 dark:text-white sm:text-4xl">
          {post.title}
        </h1>

        {post.intro.map((p, i) => (
          <p key={i} className={`mt-5 leading-relaxed text-slate-600 dark:text-slate-300 ${i === 0 ? 'text-lg' : 'text-base'}`}>
            {p}
          </p>
        ))}

        {post.sections.map((section) => (
          <section key={section.h2} className="mt-10">
            <h2 className="font-display text-2xl font-bold text-ink-900 dark:text-white">
              {section.h2}
            </h2>
            {section.paragraphs?.map((p, i) => (
              <p key={i} className="mt-4 leading-relaxed text-slate-600 dark:text-slate-300">
                {p}
              </p>
            ))}
            {section.list && (
              <ul className="mt-4 space-y-2.5">
                {section.list.map((item, i) => (
                  <li key={i} className="flex gap-3 leading-relaxed text-slate-600 dark:text-slate-300">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" />
                    {item}
                  </li>
                ))}
              </ul>
            )}
          </section>
        ))}

        {post.faqs && (
          <div className="mt-12 border-t border-slate-200 pt-6 dark:border-slate-800">
            <FaqSection faqs={post.faqs} title="Common questions" />
          </div>
        )}

        <div className="mt-12 rounded-2xl bg-slate-100 p-6 dark:bg-slate-900">
          <p className="text-sm font-semibold text-ink-900 dark:text-white">Try it with your numbers</p>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            Every calculator on FinCalc is free, instant, and runs entirely in your browser.
          </p>
        </div>
      </article>

      <RelatedLinks items={post.relatedLinks} title="Related calculators & guides" />

      <section className="mx-auto max-w-6xl px-4 pb-14 sm:px-6" aria-label="More guides">
        <h2 className="font-display text-2xl font-bold text-ink-900 dark:text-white">More from the blog</h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-3">
          {others.map((p) => (
            <Link
              key={p.slug}
              to={p.route}
              className="card group p-5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg"
            >
              <span className="text-xs font-bold uppercase tracking-wide text-brand-600 dark:text-brand-400">
                {p.category}
              </span>
              <h3 className="mt-2 font-display text-base font-bold leading-snug text-ink-900 dark:text-white">
                {p.title}
              </h3>
              <span className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-brand-700 group-hover:gap-2 dark:text-brand-400">
                Read
              </span>
            </Link>
          ))}
        </div>
      </section>

      <NewsletterSignup />
    </>
  );
}
