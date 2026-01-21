import Link from 'next/link';

export default function Navbar() {
    return (
        <nav className="border-b border-gray-200 bg-white sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
                {/* Logo */}
                <Link href="/" className="flex items-baseline group">
                    <span className="font-serif text-2xl font-bold tracking-tight text-gray-900 group-hover:opacity-80 transition-opacity">
                        HILTON
                    </span>
                    <span className="ml-2 font-sans text-xs font-semibold tracking-[0.2em] text-gray-500 uppercase">
                        Stories
                    </span>
                </Link>

                {/* Desktop Navigation */}
                <div className="hidden md:flex items-center space-x-8">
                    <Link href="/articles" className="text-sm font-medium text-gray-700 hover:text-[var(--color-hilton-navy)] transition-colors">
                        News Releases
                    </Link>
                    <Link href="/articles" className="text-sm font-medium text-gray-700 hover:text-[var(--color-hilton-navy)] transition-colors">
                        Trends
                    </Link>
                    <Link href="/submit" className="text-sm font-medium text-gray-700 hover:text-[var(--color-hilton-navy)] transition-colors">
                        Submit Story
                    </Link>
                </div>

                {/* CTA Button */}
                <div>
                    <button className="bg-[var(--color-hilton-navy)] text-white px-6 py-2.5 text-sm font-bold tracking-wide rounded-sm hover:opacity-90 transition-all uppercase">
                        Book Now
                    </button>
                </div>
            </div>
        </nav>
    );
}
