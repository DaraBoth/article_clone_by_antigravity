import { Article } from "@/types/article";
import fs from 'fs/promises';
import path from 'path';

const DATA_FILE_PATH = path.join(process.cwd(), 'data', 'articles.json');

export async function getArticles(): Promise<Article[]> {
    try {
        const fileContent = await fs.readFile(DATA_FILE_PATH, 'utf-8');
        const articles: Article[] = JSON.parse(fileContent);
        return articles;
    } catch (error) {
        console.error("Error reading articles:", error);
        return [];
    }
}

export async function getArticleBySlug(slug: string): Promise<Article | null> {
    const articles = await getArticles();
    const article = articles.find((a) => a.slug === slug);
    return article || null;
}
