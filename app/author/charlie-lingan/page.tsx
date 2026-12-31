import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import ArticleCard from '@/components/ArticleCard';
import { getAllPosts } from '@/lib/posts';

export const metadata: Metadata = {
  title: 'Charlie Lingan — Founder & Hair Regrowth Researcher',
  description:
    'Meet Charlie Lingan, founder of Minoxidil USA and You Minox. Learn about his dermo-cosmetic formulation experience and PubMed-cited editorial standards.',
  alternates: {
    canonical: 'https://minoxidil-usa.com/author/charlie-lingan/',
  },
  openGraph: {
    title: 'Charlie Lingan — Founder of Minoxidil USA & You Minox',
    description:
      'Founder of You Minox and Minoxidil-USA.com, dedicated to clear, evidence-based education on topical and cream-based Minoxidil for hair and beard growth.',
    url: 'https://minoxidil-usa.com/author/charlie-lingan/',
    type: 'profile',
    images: [
      {
        url: 'https://minoxidil-usa.com/images/brand/charlie-lingan.webp',
        width: 400,
        height: 400,
        alt: 'Charlie Lingan - Founder of Minoxidil USA & You Minox',
      },
    ],
  },
};

export default function CharlieLinganAuthorPage() {
  const allPosts = getAllPosts();
  const featuredGuides = allPosts
    .filter((p) => p.isPowerPage)
    .slice(0, 9);

  const profileJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    '@id': 'https://minoxidil-usa.com/author/charlie-lingan/#profilepage',
    url: 'https://minoxidil-usa.com/author/charlie-lingan/',
    name: 'Charlie Lingan — Founder & Lead Editor at Minoxidil USA',
    mainEntity: {
      '@type': 'Person',
      '@id': 'https://minoxidil-usa.com/author/charlie-lingan/#person',
      name: 'Charlie Lingan',
      alternateName: 'Carlos Eden Lingan Borja',
      jobTitle: 'Founder & Dermo-Cosmetic Hair Growth Researcher',
      url: 'https://minoxidil-usa.com/author/charlie-lingan/',
      image: 'https://minoxidil-usa.com/images/brand/charlie-lingan.webp',
      sameAs: [
        'https://minoxidil-usa.com/carlos-eden-lingan-borja/',
        'https://charlielingan.com/en',
        'https://charlielingan.com/es',
        'https://youminox.com/',
      ],
      worksFor: {
        '@type': 'Organization',
        name: 'You Minox',
        url: 'https://youminox.com/',
      },
      knowsAbout: [
        'Topical Minoxidil Formulations',
        'Cream-Based Minoxidil Carriers',
        'Androgenetic Alopecia Education',
        'Beard Follicle Maturation',
        'Propylene Glycol Contact Dermatitis Prevention',
      ],
    },
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-10 md:py-14">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profileJsonLd) }}
      />

      <Breadcrumbs
        items={[
          { label: 'Home', href: '/' },
          { label: 'Author: Charlie Lingan' },
        ]}
      />

      {/* Author Hero Card */}
      <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 mb-12">
        <div className="flex flex-col md:flex-row items-center md:items-start gap-8">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/brand/charlie-lingan.webp"
            alt="Charlie Lingan - Founder of Minoxidil USA & You Minox"
            width={180}
            height={180}
            className="w-36 h-36 sm:w-44 sm:h-44 rounded-3xl object-cover border-4 border-primary-100 shadow-md flex-shrink-0"
          />
          <div className="flex-grow text-center md:text-left">
            <span className="inline-block px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-primary-50 text-primary-800 border border-primary-200 mb-3">
              Founder &amp; Lead Content Editor
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-3">
              Charlie Lingan
            </h1>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed mb-5">
              Charlie Lingan (legal name <strong>Carlos Eden Lingan Borja</strong>) is the founder of <strong>Minoxidil-USA.com</strong> and the creator of{' '}
              <a
                href="https://youminox.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary-700 font-semibold underline hover:text-primary-900"
              >
                You Minox
              </a>
              , a dermo-cosmetic brand trusted by over 600,000+ community followers across TikTok, Instagram, and YouTube for pioneering gentle, propylene-glycol-free cream-based Minoxidil routines for hair and beard growth.
            </p>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-6">
              After seeing thousands of users quit topical liquid Minoxidil due to severe flaking, dryness, and inconsistent online advice, Charlie launched Minoxidil USA to translate peer-reviewed dermatology studies (PubMed / <em>JAAD</em>) and U.S. FDA-approved Drug Facts labeling into clear, practical guides.
            </p>

            <div className="flex flex-wrap items-center justify-center md:justify-start gap-3">
              <a
                href="https://charlielingan.com/en"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-bold px-5 py-2.5 rounded-xl transition-colors"
              >
                Official Website (CharlieLingan.com) ↗
              </a>
              <a
                href="https://youminox.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 bg-primary-600 hover:bg-primary-700 text-white text-xs sm:text-sm font-bold px-5 py-2.5 rounded-xl transition-colors"
              >
                Explore You Minox ↗
              </a>
              <Link
                href="/carlos-eden-lingan-borja/"
                className="inline-flex items-center gap-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs sm:text-sm font-bold px-5 py-2.5 rounded-xl transition-colors"
              >
                Ownership &amp; E-E-A-T Disclosure &rarr;
              </Link>
              <Link
                href="/editorial-policy/"
                className="inline-flex items-center gap-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs sm:text-sm font-bold px-5 py-2.5 rounded-xl transition-colors"
              >
                Read Our Editorial Policy &rarr;
              </Link>
            </div>
          </div>
        </div>

        {/* Transparency & Expertise Highlights */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-8 pt-8 border-t border-slate-100">
          <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200/70">
            <h2 className="text-sm font-extrabold text-slate-900 uppercase tracking-wider mb-2">
              Formulation Experience
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Hands-on industry experience developing moisturizing cream emulsions designed to solve propylene glycol contact dermatitis on facial and scalp skin.
            </p>
          </div>
          <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200/70">
            <h2 className="text-sm font-extrabold text-slate-900 uppercase tracking-wider mb-2">
              Evidence-First Sourcing
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Every clinical guide on Minoxidil USA cites primary peer-reviewed literature (PubMed / NIH) and official FDA-approved Drug Facts labeling—never unverified claims.
            </p>
          </div>
          <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200/70">
            <h2 className="text-sm font-extrabold text-slate-900 uppercase tracking-wider mb-2">
              Transparent Disclosure
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Charlie is an entrepreneur and hair-care educator, not a licensed physician. Content is educational only and transparently discloses sponsorship by You Minox.
            </p>
          </div>
        </div>
      </section>

      {/* Flagship Guides Authored */}
      {featuredGuides.length > 0 && (
        <section>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                Featured Clinical Guides by Charlie Lingan
              </h2>
              <p className="text-slate-600 text-sm sm:text-base mt-1">
                Our highest-impact, PubMed-cited comparisons and Minoxidil usage protocols.
              </p>
            </div>
            <Link
              href="/comparison/"
              className="text-sm font-bold text-primary-700 hover:text-primary-900"
            >
              Browse All Comparisons &rarr;
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {featuredGuides.map((post) => (
              <ArticleCard key={post.slug} post={post} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
