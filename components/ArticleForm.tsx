'use client';
import { useState, FormEvent } from 'react';
import { submitArticleAction } from '@/app/actions';
import { Article } from '@/types/article';

export default function ArticleForm() {
    const [formData, setFormData] = useState({
        title: '',
        excerpt: '',
        content: '',
        coverImage: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1200&q=80', // Default for now
        author: '',
        category: 'News Releases'
    });
    const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
    const [errors, setErrors] = useState<Record<string, string>>({});

    const validate = () => {
        const newErrors: Record<string, string> = {};
        if (!formData.title.trim()) newErrors.title = 'Title is required';
        if (!formData.excerpt.trim()) newErrors.excerpt = 'Subtitle/Excerpt is required';
        if (!formData.content.trim()) newErrors.content = 'Content is required';
        if (!formData.author.trim()) newErrors.author = 'Author is required';
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        if (!validate()) return;

        setStatus('submitting');

        // Create new article object
        const newArticle: Article = {
            ...formData,
            slug: formData.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''),
            publishedAt: new Date().toISOString(),
        };

        try {
            const result = await submitArticleAction(newArticle);
            if (result.success) {
                setStatus('success');
                setFormData({
                    title: '', excerpt: '', content: '', author: '', category: 'News Releases',
                    coverImage: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1200&q=80'
                });
            } else {
                console.error(result.message);
                setStatus('error');
            }
        } catch (error) {
            console.error(error);
            setStatus('error');
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        if (errors[e.target.name]) {
            setErrors({ ...errors, [e.target.name]: '' });
        }
    };

    if (status === 'success') {
        return (
            <div className="bg-green-50 border border-green-200 text-green-800 p-8 rounded-sm text-center">
                <h3 className="text-2xl font-serif font-bold mb-2">Submission Successful!</h3>
                <p>Your article has been submitted to the queue.</p>
                <button
                    onClick={() => setStatus('idle')}
                    className="mt-6 px-6 py-2 bg-green-700 text-white text-sm font-bold uppercase rounded-sm"
                >
                    Submit Another
                </button>
            </div>
        );
    }

    return (
        <form onSubmit={handleSubmit} className="bg-white p-8 md:p-12 shadow-sm border border-gray-100">
            <h2 className="text-2xl font-serif font-bold mb-8 pb-4 border-b border-gray-100">Submit a Story</h2>

            <div className="space-y-6">
                <div>
                    <label className="block text-xs font-bold uppercase text-gray-500 mb-2">Title <span className="text-red-500">*</span></label>
                    <input
                        type="text"
                        name="title"
                        value={formData.title}
                        onChange={handleChange}
                        className={`w-full p-4 border rounded-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-hilton-navy)] transition-all ${errors.title ? 'border-red-500 bg-red-50' : 'border-gray-200'}`}
                        placeholder="Enter article headline..."
                    />
                    {errors.title && <p className="text-red-500 text-xs mt-1">{errors.title}</p>}
                </div>

                <div>
                    <label className="block text-xs font-bold uppercase text-gray-500 mb-2">Subtitle / Excerpt <span className="text-red-500">*</span></label>
                    <textarea
                        name="excerpt"
                        value={formData.excerpt}
                        onChange={handleChange}
                        rows={3}
                        className={`w-full p-4 border rounded-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-hilton-navy)] ${errors.excerpt ? 'border-red-500 bg-red-50' : 'border-gray-200'}`}
                        placeholder="Short summary..."
                    />
                    {errors.excerpt && <p className="text-red-500 text-xs mt-1">{errors.excerpt}</p>}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-xs font-bold uppercase text-gray-500 mb-2">Author <span className="text-red-500">*</span></label>
                        <input
                            type="text"
                            name="author"
                            value={formData.author}
                            onChange={handleChange}
                            className={`w-full p-4 border rounded-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-hilton-navy)] ${errors.author ? 'border-red-500 bg-red-50' : 'border-gray-200'}`}
                            placeholder="Author Name"
                        />
                        {errors.author && <p className="text-red-500 text-xs mt-1">{errors.author}</p>}
                    </div>
                    <div>
                        <label className="block text-xs font-bold uppercase text-gray-500 mb-2">Category</label>
                        <select
                            name="category"
                            value={formData.category}
                            onChange={handleChange}
                            className="w-full p-4 border border-gray-200 rounded-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-hilton-navy)] bg-white"
                        >
                            <option>News Releases</option>
                            <option>Trends</option>
                            <option>Sustainability</option>
                            <option>Openings</option>
                        </select>
                    </div>
                </div>

                <div>
                    <label className="block text-xs font-bold uppercase text-gray-500 mb-2">Cover Image URL</label>
                    <input
                        type="text"
                        name="coverImage"
                        value={formData.coverImage}
                        onChange={handleChange}
                        className="w-full p-4 border border-gray-200 rounded-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-hilton-navy)] font-mono text-xs text-gray-600"
                        placeholder="https://..."
                    />
                    <p className="text-xs text-gray-400 mt-1">Paste an Unsplash URL for demo purposes.</p>
                </div>

                <div>
                    <label className="block text-xs font-bold uppercase text-gray-500 mb-2">Content (Rich Text HTML) <span className="text-red-500">*</span></label>
                    <textarea
                        name="content"
                        value={formData.content}
                        onChange={handleChange}
                        rows={10}
                        className={`w-full p-4 border rounded-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-hilton-navy)] font-mono text-sm ${errors.content ? 'border-red-500 bg-red-50' : 'border-gray-200'}`}
                        placeholder="<p>Write your article content here...</p>"
                    />
                    {errors.content && <p className="text-red-500 text-xs mt-1">{errors.content}</p>}
                </div>

                <div className="pt-6">
                    <button
                        type="submit"
                        disabled={status === 'submitting'}
                        className="w-full bg-[var(--color-hilton-navy)] text-white font-bold uppercase tracking-widest py-4 rounded-sm hover:opacity-90 transition-opacity disabled:opacity-50"
                    >
                        {status === 'submitting' ? 'Submitting...' : 'Submit Article'}
                    </button>
                </div>
            </div>
        </form>
    );
}
