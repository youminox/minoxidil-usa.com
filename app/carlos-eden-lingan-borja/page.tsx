import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';

const PAGE_URL = 'https://minoxidil-usa.com/carlos-eden-lingan-borja/';

export const metadata: Metadata = {
  title: 'Carlos Eden Lingan Borja (Charlie Lingan) — Owner of Minoxidil USA',
  description:
    'Official ownership and E-E-A-T editorial disclosure for minoxidil-usa.com, an evidence-based US resource on Minoxidil for hair and beard regrowth owned by CARLOS EDEN LINGAN BORJA (Charlie Lingan).',
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: 'Carlos Eden Lingan Borja (Charlie Lingan) — Owner of Minoxidil-USA.com',
    description:
      'Verified legal ownership, business credentials, editorial mission, and direct contact information for CARLOS EDEN LINGAN BORJA, publisher of Minoxidil USA.',
    url: PAGE_URL,
    type: 'profile',
    images: [
      {
        url: 'https://minoxidil-usa.com/images/brand/charlie-lingan.webp',
        width: 400,
        height: 400,
        alt: 'Carlos Eden Lingan Borja (Charlie Lingan) — Owner of Minoxidil-USA.com',
      },
    ],
  },
};

export default function CarlosEdenLinganBorjaPage() {
  const profileJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    url: PAGE_URL,
    name: 'Carlos Eden Lingan Borja — Official Owner of Minoxidil-USA.com',
    inLanguage: 'en-US',
    mainEntity: {
      '@type': 'Person',
      '@id': 'https://minoxidil-usa.com/author/charlie-lingan/#person',
      name: 'Carlos Eden Lingan Borja',
      alternateName: 'Charlie Lingan',
      email: 'info@charlielingan.com',
      url: 'https://minoxidil-usa.com/author/charlie-lingan/',
      sameAs: [
        'https://minoxidil-usa.com/author/charlie-lingan/',
        'https://charlielingan.com/en',
        'https://charlielingan.com/es',
        'https://youminox.com/',
      ],
      jobTitle: 'Founder, Legal Owner, and Editorial Director of Minoxidil-USA.com',
      image: 'https://minoxidil-usa.com/images/brand/charlie-lingan.webp',
    },
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 md:py-14">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profileJsonLd) }}
      />

      <Breadcrumbs
        items={[
          { label: 'Home', href: '/' },
          { label: 'Carlos Eden Lingan Borja' },
        ]}
      />

      {/* Layout Variant 1: Clinical Single-Column Narrative & Structured Trust Strip */}
      <div className="space-y-8">
        {/* Top Clinical Profile Header Card */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-7">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/brand/charlie-lingan.webp"
              alt="Carlos Eden Lingan Borja (Charlie Lingan), owner of Minoxidil-USA.com"
              width={144}
              height={144}
              className="w-28 h-28 sm:w-36 sm:h-36 rounded-2xl object-cover border-4 border-primary-100 shadow-sm flex-shrink-0"
            />
            <div className="text-center sm:text-left">
              <span className="inline-block px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-primary-50 text-primary-800 border border-primary-200 mb-3">
                Verified Ownership &bull; E-E-A-T Disclosure
              </span>
              <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                CARLOS EDEN LINGAN BORJA{' '}
                <span className="text-primary-700">(Charlie Lingan)</span>
              </h1>
              <p className="mt-3 text-slate-600 text-base sm:text-lg leading-relaxed">
                Founder, legal owner, and editorial director responsible for{' '}
                <strong className="text-slate-900">minoxidil-usa.com</strong>, an
                evidence-based US clinical reference covering Minoxidil for scalp hair
                restoration and beard regrowth.
              </p>
            </div>
          </div>

          {/* 4-Item Quick Verification Strip */}
          <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-8 pt-6 border-t border-slate-100 text-sm">
            <div className="rounded-2xl bg-slate-50 border border-slate-200/70 p-4">
              <dt className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                Legal Owner
              </dt>
              <dd className="mt-1 font-bold text-slate-900">
                CARLOS EDEN LINGAN BORJA
              </dd>
            </div>
            <div className="rounded-2xl bg-slate-50 border border-slate-200/70 p-4">
              <dt className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                Public Name
              </dt>
              <dd className="mt-1 font-bold text-slate-900">Charlie Lingan</dd>
            </div>
            <div className="rounded-2xl bg-slate-50 border border-slate-200/70 p-4">
              <dt className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                Published Domain
              </dt>
              <dd className="mt-1 font-bold text-primary-700">minoxidil-usa.com</dd>
            </div>
            <div className="rounded-2xl bg-slate-50 border border-slate-200/70 p-4">
              <dt className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                Official Email
              </dt>
              <dd className="mt-1">
                <a
                  href="mailto:info@charlielingan.com"
                  className="font-bold text-primary-700 hover:text-primary-900 underline break-all"
                >
                  info@charlielingan.com
                </a>
              </dd>
            </div>
          </dl>
        </section>

        {/* Section 1: Legal Ownership & Compliance */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-4">
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-primary-900 tracking-tight">
            Legal Ownership and Editorial Oversight of Minoxidil-USA.com
          </h2>
          <p className="text-slate-700 leading-relaxed text-base sm:text-lg">
            <strong>minoxidil-usa.com</strong> is wholly owned and operated by{' '}
            <strong>
              CARLOS EDEN LINGAN BORJA, better known as{' '}
              <Link
                href="/author/charlie-lingan/"
                className="text-primary-700 hover:text-primary-900 underline"
              >
                Charlie Lingan
              </Link>
            </strong>
            , who serves as the site&apos;s founder, legal proprietor, and editorial
            director. Every clinical guide, formulation comparison, and safety overview
            published on this hub falls under his direct editorial accountability.
          </p>
          <p className="text-slate-700 leading-relaxed text-base sm:text-lg">
            Maintaining a clear, verifiable ownership page reflects our commitment to
            reader trust and full compliance with{' '}
            <strong>Google AdSense</strong> publisher standards, the{' '}
            <strong>Amazon Associates Operating Agreement</strong>, and Google&apos;s{' '}
            <strong>E-E-A-T</strong> (Experience, Expertise, Authoritativeness, and
            Trustworthiness) evaluation framework for health-adjacent educational
            content.
          </p>
        </section>

        {/* Section 2: Specific Clinical Niche Purpose */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-4">
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-primary-900 tracking-tight">
            Why Minoxidil-USA.com Exists: Clinical Minoxidil Guides for Hair and Beard Regrowth
          </h2>
          <p className="text-slate-700 leading-relaxed text-base sm:text-lg">
            People researching Minoxidil in the United States often run into anecdotal
            forum claims, misleading before-and-after expectations, and poor guidance on
            how carrier vehicles affect skin tolerance.{' '}
            <strong>minoxidil-usa.com</strong> was built to organize peer-reviewed
            dermatology trials, FDA-approved Drug Facts guidance, and practical usage data into
            readable guides covering foam, liquid, and cream-based Minoxidil formulas for
            both scalp hair and facial beard density.
          </p>
          <p className="text-slate-700 leading-relaxed text-base sm:text-lg">
            By breaking down shedding timelines, propylene glycol irritation, realistic
            application intervals, and side-effect warning signs with honest analysis,
            this hub helps readers make safer, better-informed regrowth decisions while
            saving time and avoiding wasted spending on mismatched routines.
          </p>
        </section>

        {/* Section 3: Visual Professional Credential Card (ZERO external links to brands) */}
        <section className="rounded-3xl bg-gradient-to-br from-slate-950 via-slate-900 to-primary-950 text-white p-6 sm:p-10 shadow-lg border border-primary-800/40">
          <span className="inline-block px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-primary-500/20 text-primary-300 border border-primary-400/30 mb-3">
            Verified Business Trajectory
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Brand-Building Experience Behind Our Minoxidil Formula Comparisons
          </h2>
          <p className="mt-3 text-slate-300 leading-relaxed text-base">
            Charlie Lingan brings real-world operational perspective as a digital
            entrepreneur and builder of established consumer and service brands,
            combining hands-on product formulation knowledge with direct customer
            feedback across multiple markets.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-7">
            <div className="rounded-2xl bg-white/5 border border-white/10 p-5">
              <p className="font-display text-lg font-extrabold text-primary-300">
                You Minox
              </p>
              <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                Established hair and beard care brand recognized for gentle,
                moisturizing topical formulations and consumer education.
              </p>
            </div>
            <div className="rounded-2xl bg-white/5 border border-white/10 p-5">
              <p className="font-display text-lg font-extrabold text-primary-300">
                Venzzio
              </p>
              <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                Digital commerce and private-brand venture focused on structured product
                development and customer-first fulfillment.
              </p>
            </div>
            <div className="rounded-2xl bg-white/5 border border-white/10 p-5">
              <p className="font-display text-lg font-extrabold text-primary-300">
                Proflimsa
              </p>
              <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                Commercial services enterprise built on strict operational compliance,
                service continuity, and institutional reliability.
              </p>
            </div>
          </div>
        </section>

        {/* Section 4: Single External Dofollow Link to https://charlielingan.com */}
        <section className="rounded-3xl bg-primary-50/70 border border-primary-200 p-6 sm:p-8 space-y-3">
          <h2 className="font-display text-xl sm:text-2xl font-extrabold text-primary-950 tracking-tight">
            Further Background on the Publisher of Minoxidil-USA.com
          </h2>
          <p className="text-slate-700 leading-relaxed text-base sm:text-lg">
            Readers, journalists, and healthcare educators who would like to review the
            broader entrepreneurial biography, digital publishing portfolio, and public
            profile of the proprietor behind this Minoxidil clinical hub can visit the
            personal website of{' '}
            <a
              href="https://charlielingan.com"
              className="font-bold text-primary-800 underline decoration-primary-500 underline-offset-4 hover:text-primary-950 transition-colors"
            >
              Charlie Lingan
            </a>{' '}
            for complete background details.
          </p>
        </section>

        {/* Section 5: Direct Official Contact */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-4">
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-primary-900 tracking-tight">
            Direct Editorial Contact for Minoxidil-USA.com Readers and Partners
          </h2>
          <p className="text-slate-700 leading-relaxed text-base sm:text-lg">
            If you have a question about our Minoxidil dosage and safety guides, want to
            flag a PubMed or FDA citation update, or wish to discuss editorial or
            commercial inquiries regarding minoxidil-usa.com, please write directly to{' '}
            <a
              href="mailto:info@charlielingan.com"
              className="font-bold text-primary-700 underline underline-offset-4 hover:text-primary-900"
            >
              info@charlielingan.com
            </a>
            .
          </p>
          <div className="pt-2 flex flex-wrap gap-3">
            <a
              href="mailto:info@charlielingan.com"
              className="inline-flex items-center justify-center rounded-xl bg-primary-600 hover:bg-primary-700 text-white text-sm font-bold px-5 py-3 shadow-sm transition-colors"
            >
              Email info@charlielingan.com
            </a>
            <Link
              href="/editorial-policy/"
              className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-sm font-bold px-5 py-3 transition-colors"
            >
              Editorial &amp; Citation Policy
            </Link>
            <Link
              href="/legal-notice/"
              className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-sm font-bold px-5 py-3 transition-colors"
            >
              Legal Notice
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
