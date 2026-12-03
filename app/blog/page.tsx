import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowRight, Clock, Tag } from 'lucide-react';
import { getAllPosts } from '@/lib/blog';
import { PageHero } from '@/components/layout/page-hero';

export const metadata: Metadata = {
  alternates: { canonical: "https://conceptsonconcepts.net/blog" },
  title: 'Blog — Business Building Insights',
  description:
    'Actionable guides on starting a business, local SEO, branding, websites, and operations. Real strategies from Pace, FL — no fluff.',
  openGraph: {
    title: 'Blog | Concepts On Concepts',
    description:
      'Business building insights, local SEO guides, and growth strategies from Pace, FL.',
    images: ['/concepts-on-concepts-social-card.jpg'],
  },
};

export default function BlogPage() {
  const posts = getAllPosts();
  const featured = posts[0];
  const rest = posts.slice(1);

  return (
    <div className="bg-[#ffffff]">
      <PageHero
        label="Blog"
        title="BUILD SMARTER. "
        titleAccent="GROW FASTER."
        subtitle="Actionable guides, real strategies, and no-BS insights for business owners who want results — not theory."
      />

      {/* Featured Post */}
      <section className="mx-auto max-w-7xl px-6 -mt-10 relative z-10">
        <Link
          href={`/blog/${featured.slug}`}
          className="group block overflow-hidden rounded-3xl bg-white shadow-xl transition-all hover:shadow-2xl"
        >
          <div className="grid md:grid-cols-2">
            <div className="relative h-64 md:h-auto">
              <Image
                src={featured.image}
                alt={featured.title}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="p-8 md:p-12 flex flex-col justify-center">
              <span className="mb-3 inline-block w-fit rounded-full bg-[#f22f46]/10 px-3 py-1 text-xs font-bold text-[#f22f46]">
                {featured.category}
              </span>
              <h2 className="headline-font text-2xl font-black text-[#1a1a1a] md:text-3xl group-hover:text-[#f22f46] transition-colors">
                {featured.title}
              </h2>
              <p className="mt-4 text-[#1a1a1a]/70 leading-relaxed">
                {featured.description}
              </p>
              <div className="mt-6 flex items-center gap-4 text-sm text-[#1a1a1a]/50">
                <span className="flex items-center gap-1">
                  <Clock className="h-4 w-4" /> {featured.readTime}
                </span>
                <span>
                  {new Date(featured.date).toLocaleDateString('en-US', {
                    month: 'long',
                    day: 'numeric',
                    year: 'numeric',
                  })}
                </span>
              </div>
              <div className="mt-6 flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-[#f22f46] group-hover:gap-3 transition-all">
                Read Article
                <ArrowRight className="h-4 w-4" />
              </div>
            </div>
          </div>
        </Link>
      </section>

      {/* Post Grid */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {rest.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group overflow-hidden rounded-3xl bg-white shadow-lg transition-all hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-6">
                <span className="mb-2 inline-block rounded-full bg-[#f22f46]/10 px-3 py-1 text-xs font-bold text-[#f22f46]">
                  {post.category}
                </span>
                <h3 className="mt-2 text-lg font-bold text-[#1a1a1a] group-hover:text-[#f22f46] transition-colors">
                  {post.title}
                </h3>
                <p className="mt-2 text-sm text-[#1a1a1a]/60 line-clamp-2">
                  {post.description}
                </p>
                <div className="mt-4 flex items-center gap-3 text-xs text-[#1a1a1a]/50">
                  <span className="flex items-center gap-1">
                    <Clock className="h-3 w-3" /> {post.readTime}
                  </span>
                  <span>
                    {new Date(post.date).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric',
                    })}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#1a1a1a] py-20">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h2 className="headline-font text-3xl font-black text-white md:text-5xl">
            Want Us to Build It For You?
          </h2>
          <p className="mt-4 text-lg text-white/60">
            Stop reading guides and start building. Free discovery call — zero
            pressure.
          </p>
          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
            <Link
              href="/book"
              className="btn-lift ripple rounded-full bg-[#f22f46] px-8 py-4 font-bold text-white"
            >
              Book Free Discovery Call
            </Link>
            <Link
              href="/services"
              className="btn-lift rounded-full border-2 border-white px-8 py-4 font-bold text-white hover:bg-white hover:text-[#1a1a1a] transition-all"
            >
              Browse Services
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
