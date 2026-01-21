import { notFound } from 'next/navigation';
import { getArticleBySlug, getArticles } from '@/lib/articles';
import ArticleDetail from '@/components/ArticleDetail';

// Generate static params for existing mocks to enable static export/faster loads if needed
export async function generateStaticParams() {
    const articles = await getArticles();
    return articles.map((article) => ({
        slug: article.slug,
    }));
}

interface PageProps {
    params: Promise<{ slug: string }>;
}

export default async function ArticlePage({ params }: PageProps) {
    const { slug } = await params;
    const article = await getArticleBySlug(slug);

    if (!article) {
        notFound();
    }

    return (
        <main className="bg-white">
            <ArticleDetail article={article} />
        </main>
    );
}
