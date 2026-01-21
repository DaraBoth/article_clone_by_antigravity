import { getArticles } from '@/lib/articles';
import ArticleList from '@/components/ArticleList';

export default async function ArticlesPage() {
    const articles = await getArticles();

    return (
        <div className="bg-[var(--background)] min-h-screen pb-20">
            <div className="bg-white border-b border-gray-200">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                    <h1 className="font-serif text-5xl font-bold text-gray-900 mb-4">News Releases</h1>
                    <p className="text-gray-500 max-w-2xl">
                        The latest updates, openings, and corporate news from across the global portfolio.
                    </p>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <ArticleList articles={articles} />
            </div>
        </div>
    );
}
