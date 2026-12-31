import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';

export const metadata: Metadata = {
  title: 'Editorial Policy & Clinical Citation Standards',
  description:
    'Read Minoxidil USA\'s editorial policy: how we cite PubMed trials and FDA-approved Drug Facts labels, maintain medical accuracy, and disclose sponsorships.',
  alternates: {
    canonical: 'https://minoxidil-usa.com/editorial-policy/',
  },
  openGraph: {
    title: 'Editorial Policy & Clinical Citation Standards',
    description:
      'Read Minoxidil USA\'s editorial policy: how we cite PubMed trials and FDA-approved Drug Facts labels, maintain medical accuracy, and disclose sponsorships.',
    url: 'https://minoxidil-usa.com/editorial-policy/',
    type: 'website',
    locale: 'en_US',
    siteName: 'Minoxidil USA',
  },
};

export default function EditorialPolicyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Editorial Policy' }]} />

      <div className="bg-white p-8 sm:p-12 rounded-3xl border border-slate-200/80 shadow-sm space-y-6">
        <span className="inline-block px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-emerald-50 text-emerald-800 border border-emerald-200">
          Trust, Transparency &amp; Citations
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          Editorial Policy &amp; Clinical Citation Standards
        </h1>
        <p className="text-sm text-slate-500">Last updated: December 31, 2026</p>

        <div className="prose prose-slate prose-lg max-w-none">
          <h2>1. Evidence-Based Sourcing (PubMed &amp; FDA-approved Drug Facts labels)</h2>
          <p>
            Health and hair-loss information impacts real daily decisions. Every clinical guide on <strong>Minoxidil-USA.com</strong> is researched against primary dermatological literature, including:
          </p>
          <ul>
            <li>U.S. Food and Drug Administration (FDA) approved Topical Minoxidil Drug Facts labels (NDAs &amp; generic ANDAs via NIH DailyMed).</li>
            <li>Peer-reviewed randomized clinical trials indexed in PubMed / National Library of Medicine (such as the <em>Journal of the American Academy of Dermatology</em>, <em>Dermatologic Therapy</em>, and <em>International Journal of Trichology</em>).</li>
            <li>Recognized dermatology consensus guidance regarding systemic absorption, microneedling wait intervals, pregnancy contraindications, and pet toxicity precautions.</li>
          </ul>

          <h2>2. Content Consolidation, Updates &amp; Corrections</h2>
          <p>
            We regularly audit our library to eliminate duplicate topics, correct outdated claims, and update dosing or safety guidance whenever new peer-reviewed studies are published. Each updated guide displays its exact revision date in both the visible byline and structured JSON-LD metadata.
          </p>

          <h2>3. Educational Purpose — Not Medical Advice</h2>
          <p>
            All articles authored by{' '}
            <Link href="/author/charlie-lingan/" className="text-primary-700 font-semibold">
              Charlie Lingan
            </Link>{' '}
            and the Minoxidil USA editorial team are strictly for educational and informational purposes. Neither Minoxidil-USA.com nor its founder provides medical diagnoses, prescriptions, or individualized clinical care. Always consult a licensed physician or board-certified dermatologist before starting, combining, or discontinuing medications such as Minoxidil or Finasteride—especially if you have cardiovascular conditions, are pregnant or nursing, or experience systemic side effects.
          </p>

          <h2>4. Sponsorship, Advertising &amp; Affiliate Independence</h2>
          <p>
            To keep our clinical library free to read, Minoxidil-USA.com is supported through three transparent channels:
          </p>
          <ul>
            <li><strong>Brand Sponsorship:</strong> Founded and sponsored by{' '}
              <a href="https://youminox.com/" target="_blank" rel="noopener noreferrer">
                You Minox (youminox.com)
              </a>. Whenever we discuss cream-based Minoxidil, our affiliation with You Minox is explicitly disclosed.</li>
            <li><strong>Amazon Associates Program:</strong> We participate in the Amazon Services LLC Associates Program (<code>minoxidilusa-20</code> US / <code>minoxidilusa-21</code> ES) and may earn a small commission on qualifying grooming accessory purchases at no extra cost to readers.</li>
            <li><strong>Display Advertising:</strong> We display Google AdSense placements positioned to avoid obstructing primary answers or safety warnings.</li>
          </ul>
          <p>
            Commercial sponsorships never alter our reporting of FDA bioequivalence facts, side effect warnings, or peer-reviewed clinical trial outcomes.
          </p>
        </div>
      </div>
    </div>
  );
}
