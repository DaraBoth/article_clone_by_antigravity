import Image from 'next/image';
import Link from 'next/link';
import { Article } from '@/types/article';

interface ArticleDetailProps {
    article: Article;
}

export default function ArticleDetail({ article }: ArticleDetailProps) {
    const date = new Date(article.publishedAt).toLocaleDateString('en-US', {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
    });

    return (
        <article className="bg-white min-h-screen">
            <header className="max-w-5xl mx-auto px-4 pt-16 pb-12 text-center">
                <div className="text-xs font-bold text-[var(--color-hilton-navy)] uppercase tracking-[0.2em] mb-6">
                    {article.category} &nbsp;|&nbsp; {date}
                </div>
                <h1 className="font-serif text-4xl md:text-5xl lg:text-7xl font-bold text-gray-900 leading-[1.1] mb-8 tracking-tight">
                    {article.title}
                </h1>
            </header>

            <div className="relative w-full h-[50vh] md:h-[70vh] mb-16">
                <Image
                    src={article.coverImage}
                    alt={article.title}
                    fill
                    className="object-cover"
                    priority
                    sizes="100vw"
                />
            </div>

            <div className="max-w-3xl mx-auto px-6 pb-24">
                <div className="font-serif text-2xl md:text-3xl leading-relaxed text-gray-900 mb-12 font-medium border-l-4 border-[var(--color-hilton-navy)] pl-6">
                    {article.excerpt}
                </div>

                <div
                    className="prose prose-xl max-w-none prose-headings:font-serif prose-headings:font-bold prose-headings:text-gray-900 prose-p:text-gray-600 prose-p:leading-loose prose-a:text-[var(--color-hilton-navy)] prose-a:no-underline hover:prose-a:underline prose-img:rounded-sm prose-img:shadow-lg"
                    dangerouslySetInnerHTML={{ __html: article.content }}
                />

                <div className="mt-16 pt-8 border-t border-gray-100 text-sm text-gray-500 flex justify-between items-center">
                    <div>
                        Published by <span className="font-bold text-gray-900 uppercase tracking-wider">{article.author}</span>
                    </div>
                    {/* Social placeholder */}
                    <div className="flex gap-4">
                        <span className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center text-[var(--color-hilton-navy)]">FB</span>
                        <span className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center text-[var(--color-hilton-navy)]">LI</span>
                        <span className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center text-[var(--color-hilton-navy)]">X</span>
                    </div>
                </div>

                <div className="mt-12 flex justify-center">
                    <Link href="/articles" className="inline-flex px-8 py-3 border border-gray-300 text-gray-700 font-bold uppercase tracking-widest text-xs hover:border-[var(--color-hilton-navy)] hover:text-[var(--color-hilton-navy)] transition-colors">
                        Back to All News
                    </Link>
                </div>
            </div>
        </article>
    )
}
