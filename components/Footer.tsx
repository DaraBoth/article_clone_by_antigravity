import Link from 'next/link';

export default function Footer() {
    return (
        <footer className="bg-white border-t border-gray-200 mt-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div className="col-span-1 md:col-span-2">
                        <h3 className="font-serif text-xl font-bold mb-4">HILTON Stories</h3>
                        <p className="text-gray-500 text-sm leading-relaxed max-w-md">
                            The official source for news, stories, and insights from Hilton.
                            Discover the latest updates from our portfolio of world-class brands.
                        </p>
                    </div>

                    <div>
                        <h4 className="font-sans text-xs font-bold uppercase tracking-wider text-gray-400 mb-4">Explore</h4>
                        <ul className="space-y-3">
                            <li><Link href="/articles" className="text-sm text-gray-600 hover:text-[var(--color-hilton-navy)]">News Releases</Link></li>
                            <li><Link href="/" className="text-sm text-gray-600 hover:text-[var(--color-hilton-navy)]">Multimedia</Link></li>
                            <li><Link href="/submit" className="text-sm text-gray-600 hover:text-[var(--color-hilton-navy)]">Submit a Story</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-sans text-xs font-bold uppercase tracking-wider text-gray-400 mb-4">Connect</h4>
                        <ul className="space-y-3">
                            <li><a href="#" className="text-sm text-gray-600 hover:text-[var(--color-hilton-navy)]">LinkedIn</a></li>
                            <li><a href="#" className="text-sm text-gray-600 hover:text-[var(--color-hilton-navy)]">Twitter</a></li>
                            <li><a href="#" className="text-sm text-gray-600 hover:text-[var(--color-hilton-navy)]">Instagram</a></li>
                        </ul>
                    </div>
                </div>
                <div className="border-t border-gray-100 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-400">
                    <p>© {new Date().getFullYear()} Hilton. All rights reserved.</p>
                    <div className="flex space-x-6 mt-4 md:mt-0">
                        <a href="#" className="hover:text-gray-600">Privacy Policy</a>
                        <a href="#" className="hover:text-gray-600">Terms of Service</a>
                        <a href="#" className="hover:text-gray-600">Cookie Usage</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
