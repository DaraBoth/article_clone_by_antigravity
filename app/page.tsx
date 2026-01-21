import Link from 'next/link';
import { getArticles } from '@/lib/articles';
import ArticleCard from '@/components/ArticleCard';
import ArticleList from '@/components/ArticleList';

export default async function Home() {
  const articles = await getArticles();
  const featuredArticle = articles[0];
  const recentArticles = articles.slice(1);

  return (
    <div className="bg-[var(--background)]">
      {/* Featured Section */}
      <section className="mb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {featuredArticle && <ArticleCard article={featuredArticle} featured />}
        </div>
      </section>

      {/* Recent Stories Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="flex justify-between items-end mb-8 border-b border-gray-200 pb-4">
          <h2 className="font-serif text-3xl text-gray-900 font-bold">Latest Stories</h2>
          <Link href="/articles" className="text-sm font-bold text-[var(--color-hilton-navy)] uppercase tracking-wider hover:underline">
            View All News
          </Link>
        </div>

        <ArticleList articles={recentArticles} />
      </section>

      {/* Newsletter / Promo Section */}
      <section className="bg-[var(--color-hilton-navy)] text-white py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6">Stay Connected</h2>
          <p className="text-lg text-gray-200 mb-8 max-w-2xl mx-auto">
            Subscribe to receive the latest news, trends, and exclusive offers from Hilton's portfolio of brands directly to your inbox.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
            <input
              type="email"
              placeholder="Email Address"
              className="px-6 py-3 rounded-sm text-gray-900 focus:outline-none flex-grow"
            />
            <button className="bg-white text-[var(--color-hilton-navy)] px-8 py-3 font-bold uppercase tracking-widest rounded-sm hover:bg-gray-100 transition-colors">
              Subscribe
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
