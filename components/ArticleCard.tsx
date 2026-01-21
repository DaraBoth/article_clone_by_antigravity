import Link from 'next/link';
import Image from 'next/image';
import { Article } from '@/types/article';

interface ArticleCardProps {
    article: Article;
    featured?: boolean;
}

export default function ArticleCard({ article, featured = false }: ArticleCardProps) {
    const date = new Date(article.publishedAt).toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric'
    });

    if (featured) {
        return (
            <Link href={`/articles/${article.slug}`} className="group block relative overflow-hidden rounded-sm">
                <div className="relative h-[500px] w-full">
                    <Image
                        src={article.coverImage}
                        alt={article.title}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                        priority
                        sizes="(max-width: 768px) 100vw, 100vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                    <div className="absolute bottom-0 left-0 p-8 md:p-12 text-white max-w-4xl">
                        <div className="flex items-center space-x-3 mb-4">
                            <span className="text-xs font-bold uppercase tracking-wider bg-white/20 backdrop-blur-sm px-3 py-1 rounded-sm">
                                {article.category}
                            </span>
                            <span className="text-sm font-medium opacity-90">{date}</span>
                        </div>
                        <h2 className="text-3xl md:text-5xl font-serif font-bold leading-tight mb-4 drop-shadow-lg">
                            {article.title}
                        </h2>
                        <p className="text-lg text-gray-200 line-clamp-2 max-w-2xl font-light">
                            {article.excerpt}
                        </p>
                    </div>
                </div>
            </Link>
        );
    }

    return (
        <Link href={`/articles/${article.slug}`} className="group flex flex-col h-full bg-white border border-transparent hover:border-gray-200 transition-all p-4 rounded-sm hover:shadow-sm">
            <div className="relative h-60 w-full mb-6 overflow-hidden bg-gray-100 rounded-sm">
                <Image
                    src={article.coverImage}
                    alt={article.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 33vw"
                />
            </div>
            <div className="flex flex-col flex-grow">
                <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold text-[var(--color-hilton-navy)] uppercase tracking-wider">
                        {article.category}
                    </span>
                    <span className="text-xs text-gray-400">{date}</span>
                </div>
                <h3 className="font-serif text-xl font-bold text-gray-900 leading-snug mb-3 group-hover:text-[var(--color-hilton-navy)] transition-colors line-clamp-3">
                    {article.title}
                </h3>
                <p className="text-sm text-gray-600 line-clamp-3 mb-4 leading-relaxed">
                    {article.excerpt}
                </p>
            </div>
        </Link>
    );
}
