import { Article } from '@/types/article';
import ArticleCard from './ArticleCard';

interface ArticleListProps {
    articles: Article[];
}

export default function ArticleList({ articles }: ArticleListProps) {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {articles.map((article) => (
                <ArticleCard key={article.slug} article={article} />
            ))}
        </div>
    );
}
