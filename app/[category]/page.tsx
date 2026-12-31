import fs from 'fs';
import path from 'path';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import ArticleCard from '@/components/ArticleCard';
import Breadcrumbs from '@/components/Breadcrumbs';
import SearchBar from '@/components/SearchBar';
import YouMinoxSpotlight from '@/components/YouMinoxSpotlight';
import AdSenseUnit from '@/components/AdSenseUnit';
import AmazonAffiliateBox from '@/components/AmazonAffiliateBox';
import { getAmazonContextForCategory } from '@/lib/amazon';
import { CATEGORY_HUBS } from '@/lib/category-hubs';

export async function generateStaticParams() {
  const filePath = path.join(process.cwd(), 'content', 'categories.json');
  if (!fs.existsSync(filePath)) return [];
  const categories = JSON.parse(fs.readFileSync(filePath, 'utf8'));

  return categories.map((cat: any) => ({
    category: cat.slug,
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ category: string }> }) {
  const { category } = await params;

  const filePath = path.join(process.cwd(), 'content', 'categories.json');
  if (!fs.existsSync(filePath)) return {};

  const categories = JSON.parse(fs.readFileSync(filePath, 'utf8'));
  const catData = categories.find((c: any) => c.slug === category);

  if (!catData) return {};

  return {
    title: `Minoxidil ${catData.name} Guides (${catData.count} Expert Articles)`,
    description:
      catData.description ||
      `Explore ${catData.count} science-backed guides about Minoxidil ${catData.name} in the USA. Sponsored by You Minox (youminox.com).`,
    alternates: {
      canonical: `https://minoxidil-usa.com/${category}/`,
    },
    openGraph: {
      title: `Minoxidil ${catData.name} Guides | Minoxidil USA`,
      description:
        catData.description ||
        `Explore ${catData.count} science-backed guides about Minoxidil ${catData.name}.`,
      url: `https://minoxidil-usa.com/${category}/`,
      type: 'website',
      locale: 'en_US',
      siteName: 'Minoxidil USA',
    },
  };
}

export default async function CategoryPage({ params }: { params: Promise<{ category: string }> }) {
  const { category } = await params;

  const categoriesPath = path.join(process.cwd(), 'content', 'categories.json');
  if (!fs.existsSync(categoriesPath)) return notFound();
  const categories = JSON.parse(fs.readFileSync(categoriesPath, 'utf8'));
  const catData = categories.find((c: any) => c.slug === category);

  if (!catData) return notFound();

  const indexPath = path.join(process.cwd(), 'content', 'index.json');
  let categoryPosts: any[] = [];
  if (fs.existsSync(indexPath)) {
    const allPosts = JSON.parse(fs.readFileSync(indexPath, 'utf8'));
    categoryPosts = allPosts
      .filter((p: any) => p.category === category)
      .sort((a: any, b: any) => {
        const scoreA = (a.isPowerPage ? 5000 : 0) + (a.gscImpressions || 0);
        const scoreB = (b.isPowerPage ? 5000 : 0) + (b.gscImpressions || 0);
        if (scoreB !== scoreA) return scoreB - scoreA;
        return new Date(b.date).getTime() - new Date(a.date).getTime();
      });
  }

  const hub = CATEGORY_HUBS[category];
  const postBySlug = new Map(categoryPosts.map((p: any) => [p.slug, p]));
  const pillarPosts = hub
    ? hub.pillarSlugs.map((s) => postBySlug.get(s)).filter(Boolean)
    : categoryPosts.slice(0, 3);

  const amazonContext = getAmazonContextForCategory(category);

  const collectionJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': `https://minoxidil-usa.com/${category}/#collection`,
    url: `https://minoxidil-usa.com/${category}/`,
    name: `Minoxidil ${catData.name} Guides`,
    description: catData.description,
    inLanguage: 'en-US',
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: categoryPosts.length,
      itemListElement: categoryPosts.map((post: any, idx: number) => ({
        '@type': 'ListItem',
        position: idx + 1,
        url: `https://minoxidil-usa.com/${post.category}/${post.slug}/`,
        name: post.title,
      })),
    },
  };

  return (
    <div className="min-h-screen pb-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionJsonLd) }}
      />

      {/* Category Hero Header */}
      <div className="bg-gradient-to-br from-slate-900 via-primary-950 to-slate-900 text-white py-14 px-4 mb-10">
        <div className="max-w-5xl mx-auto text-center">
          <span className="inline-block px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-primary-500/20 text-primary-300 border border-primary-400/30 mb-3">
            {catData.count} Specialized Guides &bull; Powered by YouMinox.com
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mb-4 tracking-tight">
            Minoxidil {catData.name} Guides
          </h1>
          <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto mb-8">
            {catData.description}
          </p>
          <SearchBar />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4">
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/' },
            { label: catData.name },
          ]}
        />

        {/* Start Here: Core Pillar Highlights */}
        {pillarPosts.length > 0 && (
          <section className="mt-6 mb-8 bg-white border border-slate-200/90 rounded-2xl p-6 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
                Start Here: Core {catData.name} Pillar Guides
              </h2>
              <span className="text-xs font-bold uppercase tracking-wider text-primary-700 bg-primary-50 px-3 py-1 rounded-full">
                Recommended Reading
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {pillarPosts.map((pp: any, idx: number) => (
                <Link
                  key={pp.slug}
                  href={`/${pp.category}/${pp.slug}/`}
                  className="flex items-start gap-3 p-4 rounded-xl bg-slate-50 hover:bg-primary-50 border border-slate-200/80 hover:border-primary-300 transition-colors group"
                >
                  <span className="w-7 h-7 rounded-lg bg-primary-600 text-white font-extrabold text-xs flex items-center justify-center flex-shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <div className="min-w-0">
                    <div className="text-sm font-bold text-slate-900 group-hover:text-primary-800 leading-snug line-clamp-2">
                      {pp.title}
                    </div>
                    <div className="text-xs text-slate-500 mt-1 line-clamp-2">
                      {pp.excerpt}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        <AdSenseUnit format="auto" minHeight="250px" placement="category-top" />

        {categoryPosts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-6">
            {categoryPosts.map((post: any, idx: number) => (
              <ArticleCard key={post.slug} post={post} priority={idx < 3} />
            ))}
          </div>
        ) : (
          <p className="text-slate-600">No articles found in this category.</p>
        )}

        <AdSenseUnit format="auto" minHeight="250px" placement="category-bottom" className="mt-12" />

        {/* Curated Editorial Hub Guide Copy */}
        {hub && (
          <section className="mt-12 bg-white border border-slate-200/90 rounded-2xl p-6 sm:p-10 shadow-sm">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-4">
              {hub.introTitle}
            </h2>
            <div className="space-y-4 text-slate-700 text-sm sm:text-base leading-relaxed">
              {hub.paragraphs.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
            <div className="mt-6 bg-emerald-50/70 border border-emerald-200/80 rounded-xl p-5">
              <h3 className="text-sm font-extrabold uppercase tracking-wider text-emerald-900 mb-3">
                Key Evidence-Based Takeaways
              </h3>
              <ul className="space-y-2 text-sm text-slate-800 list-disc pl-5">
                {hub.keyTakeaways.map((tip, i) => (
                  <li key={i}>{tip}</li>
                ))}
              </ul>
            </div>
          </section>
        )}

        <div className="mt-16">
          <YouMinoxSpotlight variant="article" />
          <AmazonAffiliateBox
            variant="showcase"
            sectionTitle={amazonContext.sectionTitle}
            sectionSubtitle={amazonContext.sectionSubtitle}
            products={amazonContext.products}
          />
        </div>
      </div>
    </div>
  );
}
