import { Article } from "@/types/article";

const MOCK_ARTICLES: Article[] = [
    {
        slug: "waldorf-astoria-greece-peloponnese-scarlet-bay",
        title: "Waldorf Astoria to Debut in Greece with Waldorf Astoria developement in Peloponnese",
        excerpt: "Hilton signs agreement to manage the new luxury resort, bringing the iconic Waldorf Astoria brand to Greece for the first time.",
        content: `
      <h2>A New Chapter in Luxury</h2>
      <p>Hilton (NYSE: HLT) today announced the signing of an agreement with Scarlet Bay to manage the new <strong>Waldorf Astoria Peloponnese Scarlet Bay</strong>. This marks the debut of the iconic Waldorf Astoria brand in Greece, further expanding Hilton's luxury portfolio in Europe.</p>
      
      <h3>Unrivaled Location</h3>
      <p>Located on the southernmost tip of the Peloponnese peninsula, the resort will offer breathtaking views of the Aegean Sea. Guests will enjoy private beaches, world-class dining, and a state-of-the-art spa.</p>
      
      <ul>
        <li>Over 100 guest rooms and suites</li>
        <li>15 private villas</li>
        <li>Signature Waldorf Astoria Spa</li>
      </ul>

      <p>"We are thrilled to bring Waldorf Astoria to Greece," said the Vice President of Development at Hilton. "This property will set a new standard for luxury in the Mediterranean."</p>
    `,
        coverImage: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1200&q=80",
        publishedAt: "2025-10-15",
        author: "Hilton Press",
        category: "News Releases",
    },
    {
        slug: "hilton-lifestyle-brands-growth",
        title: "Hilton Lifestyle Brands See Record Growth in 2025",
        excerpt: "Canopy, Tempo, and Motto brands continue to expand globally with 50 new signings in Q3.",
        content: "<p>Hilton's lifestyle category continues to lead the industry in net unit growth...</p>",
        coverImage: "https://images.unsplash.com/photo-1571896349842-68cfd420d070?auto=format&fit=crop&w=1200&q=80",
        publishedAt: "2025-09-22",
        author: "Hilton Global",
        category: "Trends",
    },
    {
        slug: "sustainable-travel-initiative",
        title: "Travel with Purpose: New Sustainability Goals for 2030",
        excerpt: "Hilton reinforces its commitment to sustainable travel with ambitious new carbon reduction targets.",
        content: "<p>Our Travel with Purpose strategy is evolving to meet the challenges of tomorrow...</p>",
        coverImage: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=1200&q=80",
        publishedAt: "2025-08-30",
        author: "ESG Team",
        category: "Sustainability",
    },
    {
        slug: "conrad-singapore-orchard-opening",
        title: "Conrad Singapore Orchard Opens its Doors to Luxury Travelers",
        excerpt: "A reimagined urban oasis in the heart of Singapore's famous shopping district.",
        content: "<p>Experience the perfect blend of botanical beauty and modern luxury at the new Conrad Singapore Orchard...</p>",
        coverImage: "https://images.unsplash.com/photo-1565967511849-76a60a516170?auto=format&fit=crop&w=1200&q=80",
        publishedAt: "2025-11-05",
        author: "Asia Pacific Team",
        category: "Openings",
    }
];

export async function getArticles(): Promise<Article[]> {
    // Simulate network delay
    return new Promise((resolve) => {
        setTimeout(() => resolve(MOCK_ARTICLES), 100);
    });
}

export async function getArticleBySlug(slug: string): Promise<Article | null> {
    return new Promise((resolve) => {
        setTimeout(() => {
            const article = MOCK_ARTICLES.find((a) => a.slug === slug);
            resolve(article || null);
        }, 100);
    });
}

export async function submitArticle(article: Article): Promise<boolean> {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("Article Submitted:", article);
            MOCK_ARTICLES.unshift(article); // Add to local mock state
            resolve(true);
        }, 500);
    });
}
