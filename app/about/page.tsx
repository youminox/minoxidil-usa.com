import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import { getAllPosts, getCategories } from '@/lib/posts';

export const metadata: Metadata = {
  title: 'About Minoxidil USA — Mission, Standards & Team',
  description:
    'Learn about Minoxidil-USA.com, our evidence-based hair and beard regrowth library powered by You Minox, and how we verify every clinical guide.',
  alternates: {
    canonical: 'https://minoxidil-usa.com/about/',
  },
  openGraph: {
    title: 'About Minoxidil USA — Mission, Standards & Team',
    description:
      'Learn about Minoxidil-USA.com, our evidence-based hair and beard regrowth library powered by You Minox, and how we verify every clinical guide.',
    url: 'https://minoxidil-usa.com/about/',
    type: 'website',
    locale: 'en_US',
    siteName: 'Minoxidil USA',
  },
};

export default function AboutPage() {
  const posts = getAllPosts();
  const categories = getCategories();

  const aboutJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    url: 'https://minoxidil-usa.com/about/',
    name: 'About Minoxidil USA',
    mainEntity: {
      '@type': 'Organization',
      name: 'Minoxidil USA — Powered by You Minox',
      url: 'https://minoxidil-usa.com/',
      founder: {
        '@type': 'Person',
        name: 'Charlie Lingan',
        url: 'https://minoxidil-usa.com/author/charlie-lingan/',
      },
      sameAs: ['https://youminox.com/', 'https://charlielingan.com/en'],
    },
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutJsonLd) }}
      />

      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'About Us' }]} />

      <div className="bg-white p-8 sm:p-12 rounded-3xl border border-slate-200/80 shadow-sm space-y-6">
        <span className="inline-block px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-primary-50 text-primary-800 border border-primary-200">
          Evidence-Based Hair &amp; Beard Hub
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          About Minoxidil USA
        </h1>

        <div className="prose prose-slate prose-lg max-w-none">
          <p>
            <strong>Minoxidil-USA.com</strong> is a dedicated educational resource built to give men and women in the United States clear, unbiased, and science-backed guidance on topical and cream-based Minoxidil for scalp regrowth and facial hair enhancement.
          </p>
          <p>
            Our curated library covers <strong>{posts.length} specialized, zero-duplication clinical guides</strong> across {categories.length} core categories—from side-by-side comparisons against Finasteride and rosemary oil to proper storage, microneedling wait times, female pattern hair loss dosing, and systemic side effect awareness.
          </p>

          <h2>Why We Built This Resource</h2>
          <p>
            Hair loss and patchy beard advice online is flooded with conflicting myths, exaggerations about natural oils, and dangerous dosing shortcuts (like applying liquid Minoxidil immediately after deep microneedling or refrigerating bottles). We created Minoxidil USA to ground every practical question in primary dermatology trials indexed on <strong>PubMed / NIH</strong> and official <strong>U.S. FDA-approved Drug Facts</strong> labeling.
          </p>

          <h2>Founder &amp; Brand Relationship</h2>
          <p>
            Minoxidil USA was founded by{' '}
            <Link href="/author/charlie-lingan/" className="text-primary-700 font-semibold">
              Charlie Lingan
            </Link>{' '}
            and is proudly sponsored by{' '}
            <a href="https://youminox.com/" target="_blank" rel="noopener noreferrer">
              You Minox (youminox.com)
            </a>
            , pioneers in propylene-glycol-free, cream-based Minoxidil formulations. While You Minox sponsors the site and we feature its moisturizing cream base where relevant for sensitive skin and beard users, we evaluate generic US brands (Kirkland Signature, Rogaine, Equate, Keeps) and prescription treatments (Finasteride, Low-Dose Oral Minoxidil) objectively according to published clinical evidence.
          </p>

          <h2>Our Editorial Commitment</h2>
          <ul>
            <li><strong>Primary Clinical Citations:</strong> Every flagship comparison and safety guide cites peer-reviewed clinical studies and FDA safety labeling.</li>
            <li><strong>Safety First:</strong> We clearly flag when topical symptoms require stopping treatment and consulting a board-certified dermatologist or physician.</li>
            <li><strong>Full Disclosure:</strong> Read our full sourcing, medical disclaimer, and affiliate transparency rules in our{' '}
              <Link href="/editorial-policy/" className="text-primary-700 font-semibold">
                Editorial Policy
              </Link>.
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
