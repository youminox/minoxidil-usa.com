import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';

export const metadata: Metadata = {
  title: 'Contact Minoxidil USA — Editorial Team & Inquiries',
  description:
    'Contact the Minoxidil-USA.com editorial team for clinical citation corrections, content suggestions, partnerships, or privacy requests.',
  alternates: {
    canonical: 'https://minoxidil-usa.com/contact/',
  },
  openGraph: {
    title: 'Contact Minoxidil USA — Editorial Team & Inquiries',
    description:
      'Contact the Minoxidil-USA.com editorial team for clinical citation corrections, content suggestions, partnerships, or privacy requests.',
    url: 'https://minoxidil-usa.com/contact/',
    type: 'website',
    locale: 'en_US',
    siteName: 'Minoxidil USA',
  },
};

export default function ContactPage() {
  const contactJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    url: 'https://minoxidil-usa.com/contact/',
    name: 'Contact Minoxidil USA',
    mainEntity: {
      '@type': 'Organization',
      name: 'Minoxidil USA — Powered by You Minox',
      url: 'https://minoxidil-usa.com/',
      email: 'info@youminox.com',
      contactPoint: {
        '@type': 'ContactPoint',
        contactType: 'editorial support',
        email: 'info@youminox.com',
        availableLanguage: ['English', 'Spanish'],
      },
    },
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactJsonLd) }}
      />

      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Contact' }]} />

      <div className="bg-white p-8 sm:p-12 rounded-3xl border border-slate-200/80 shadow-sm space-y-6">
        <span className="inline-block px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-primary-50 text-primary-800 border border-primary-200">
          Editorial &amp; Reader Support
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          Contact Minoxidil USA
        </h1>

        <div className="prose prose-slate prose-lg max-w-none">
          <p>
            Have a question about one of our evidence-based hair or beard regrowth guides, spotted a clinical citation we should update, or want to discuss an editorial collaboration? Reach out directly to our team below.
          </p>

          <div className="not-prose grid sm:grid-cols-2 gap-4 my-6">
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
              <p className="text-xs font-bold uppercase tracking-wider text-primary-700 mb-1">
                Editorial &amp; Brand Inquiries
              </p>
              <a
                href="mailto:info@youminox.com"
                className="text-lg font-bold text-slate-900 hover:text-primary-700 underline"
              >
                info@youminox.com
              </a>
              <p className="text-sm text-slate-600 mt-2">
                Clinical source updates, reader topic requests, and You Minox product questions.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
              <p className="text-xs font-bold uppercase tracking-wider text-primary-700 mb-1">
                Publisher &amp; Privacy Requests
              </p>
              <a
                href="mailto:info@charlielingan.com"
                className="text-lg font-bold text-slate-900 hover:text-primary-700 underline"
              >
                info@charlielingan.com
              </a>
              <p className="text-sm text-slate-600 mt-2">
                Data privacy inquiries, legal notices, and direct correspondence with owner{' '}
                <Link href="/carlos-eden-lingan-borja/" className="text-primary-700 font-semibold underline">
                  CARLOS EDEN LINGAN BORJA (Charlie Lingan)
                </Link>
                .
              </p>
            </div>
          </div>

          <h2>Response Time &amp; Editorial Standards</h2>
          <p>
            We review all editorial messages within <strong>2–3 business days</strong>. Learn more about how we source PubMed studies and FDA-approved Drug Facts labels on our{' '}
            <Link href="/about/" className="text-primary-700 font-semibold">
              About Minoxidil USA
            </Link>{' '}
            and{' '}
            <Link href="/editorial-policy/" className="text-primary-700 font-semibold">
              Editorial &amp; Citation Policy
            </Link>{' '}
            pages.
          </p>

          <div className="not-prose rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm text-amber-950">
            <strong>Important Medical Notice:</strong> Minoxidil-USA.com is an educational publication and cannot provide individualized medical advice, diagnose hair loss conditions, or evaluate adverse reactions by email. If you experience chest pain, dizziness, rapid heartbeat, swelling, or severe scalp irritation, discontinue use immediately and consult a licensed physician or board-certified dermatologist.
          </div>
        </div>
      </div>
    </div>
  );
}
