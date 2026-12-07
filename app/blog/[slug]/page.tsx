import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowLeft, Clock, Tag, ArrowRight } from 'lucide-react';
import { getAllPosts, getPostBySlug } from '@/lib/blog';
import { notFound } from 'next/navigation';
import { JsonLd } from '@/lib/schema';

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const posts = getAllPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};

  return {
    title: post.title,
    description: post.description,
    openGraph: {
      title: post.title,
      description: post.description,
      type: 'article',
      publishedTime: post.date,
      authors: [post.author],
      images: [post.image],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.description,
      images: [post.image],
    },
    alternates: {
      canonical: `https://conceptsonconcepts.net/blog/${slug}`,
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const allPosts = getAllPosts();
  const currentIndex = allPosts.findIndex((p) => p.slug === slug);
  const relatedPosts = allPosts.filter((_, i) => i !== currentIndex).slice(0, 3);

  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.description,
    image: `https://conceptsonconcepts.net${post.image}`,
    datePublished: post.date,
    author: {
      '@type': 'Organization',
      name: post.author,
      url: 'https://conceptsonconcepts.net',
    },
    publisher: {
      '@type': 'Organization',
      name: 'Concepts On Concepts',
      url: 'https://conceptsonconcepts.net',
      logo: {
        '@type': 'ImageObject',
        url: 'https://conceptsonconcepts.net/c+.favicon.png',
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `https://conceptsonconcepts.net/blog/${slug}`,
    },
  };

  return (
    <div className="bg-[#ffffff]">
      <JsonLd data={articleJsonLd} />

      {/* Hero */}
      <section className="relative overflow-hidden pt-28 pb-16" style={{ backgroundImage: "linear-gradient(90deg, rgba(12,12,12,.88), rgba(12,12,12,.48)), url('/concepts-on-concepts-brand-hero-pace-fl.jpg')", backgroundPosition: 'center top', backgroundSize: 'cover' }}>
        <div className="mx-auto max-w-4xl -translate-y-8 px-6 md:-translate-y-14">
          <Link
            href="/blog"
            className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-white/70 hover:text-white transition"
          >
            <ArrowLeft className="h-4 w-4" /> Back to Blog
          </Link>
          <span className="mb-4 block">
            <span className="inline-block rounded-full bg-white/20 px-3 py-1 text-xs font-bold text-white">
              {post.category}
            </span>
          </span>
          <h1 className="headline-font text-3xl font-black text-white sm:text-5xl leading-tight">
            {post.title}
          </h1>
          <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-white/70">
            <span>{post.author}</span>
            <span>•</span>
            <span>
              {new Date(post.date).toLocaleDateString('en-US', {
                month: 'long',
                day: 'numeric',
                year: 'numeric',
              })}
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Clock className="h-4 w-4" /> {post.readTime}
            </span>
          </div>
        </div>
      </section>

      {/* Featured Image */}
      <section className="mx-auto max-w-4xl px-6 -mt-6 relative z-10">
        <div className="overflow-hidden rounded-3xl shadow-xl">
          <Image
            src={post.image}
            alt={post.title}
            width={1200}
            height={600}
            className="h-64 w-full object-cover md:h-96"
          />
        </div>
      </section>

      {/* Content */}
      <article className="mx-auto max-w-3xl px-6 py-16">
        <div className="prose prose-lg max-w-none">
          {post.content.map((block, i) => {
            if (block.startsWith('## ')) {
              return (
                <h2
                  key={i}
                  className="headline-font mt-12 mb-4 text-2xl font-black text-[#f22f46] md:text-3xl"
                >
                  {block.replace('## ', '')}
                </h2>
              );
            }
            return (
              <p
                key={i}
                className="mb-6 text-lg leading-relaxed text-[#1a1a1a]/80"
              >
                {block}
              </p>
            );
          })}
        </div>

        {/* Tags */}
        <div className="mt-12 flex flex-wrap gap-2">
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="inline-flex items-center gap-1 rounded-full bg-[#f22f46]/10 px-3 py-1 text-xs font-medium text-[#f22f46]"
            >
              <Tag className="h-3 w-3" /> {tag}
            </span>
          ))}
        </div>

        {/* CTA Box */}
        <div className="mt-16 rounded-3xl bg-[#f22f46] p-8 text-center md:p-12">
          <h3 className="headline-font text-2xl font-black text-white md:text-3xl">
            Want Help With This?
          </h3>
          <p className="mt-3 text-lg text-white/80">
            We do not just write about it — we build it. Book a free discovery
            call and let us map out your next move.
          </p>
          <Link
            href="/book"
            className="btn-lift mt-6 inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 font-bold text-[#f22f46] hover:bg-white/90 transition"
          >
            Book Free Discovery Call
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </article>

      {/* Related Posts */}
      {relatedPosts.length > 0 && (
        <section className="mx-auto max-w-7xl px-6 pb-20">
          <h2 className="headline-font mb-8 text-2xl font-black text-[#f22f46] md:text-3xl">
            Keep Reading
          </h2>
          <div className="grid gap-8 md:grid-cols-3">
            {relatedPosts.map((related) => (
              <Link
                key={related.slug}
                href={`/blog/${related.slug}`}
                className="group overflow-hidden rounded-3xl bg-white shadow-lg transition-all hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="relative h-40 overflow-hidden">
                  <Image
                    src={related.image}
                    alt={related.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <span className="mb-1 inline-block rounded-full bg-[#f22f46]/10 px-2 py-0.5 text-xs font-bold text-[#f22f46]">
                    {related.category}
                  </span>
                  <h3 className="mt-1 font-bold text-[#1a1a1a] group-hover:text-[#f22f46] transition-colors">
                    {related.title}
                  </h3>
                  <span className="mt-2 flex items-center gap-1 text-xs text-[#1a1a1a]/50">
                    <Clock className="h-3 w-3" /> {related.readTime}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
