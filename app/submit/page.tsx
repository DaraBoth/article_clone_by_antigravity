import ArticleForm from '@/components/ArticleForm';

export default function SubmitPage() {
    return (
        <div className="bg-[var(--background)] min-h-screen">
            <div className="bg-[var(--color-hilton-navy)] text-white py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h1 className="font-serif text-4xl font-bold mb-4">Share Your Story</h1>
                    <p className="text-gray-300 max-w-2xl mx-auto">
                        Contribute to Hilton Stories by submitting your article covering recent events, trends, or sustainability initiatives.
                    </p>
                </div>
            </div>

            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 pb-20">
                <ArticleForm />
            </div>
        </div>
    );
}
