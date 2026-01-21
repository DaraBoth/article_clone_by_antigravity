'use server';

import { revalidatePath } from 'next/cache';
import fs from 'fs/promises';
import path from 'path';
import { Article } from '@/types/article';

const DATA_FILE_PATH = path.join(process.cwd(), 'data', 'articles.json');

export async function submitArticleAction(article: Article): Promise<{ success: boolean; message?: string }> {
    try {
        // 1. Read existing data
        const fileContent = await fs.readFile(DATA_FILE_PATH, 'utf-8');
        const articles: Article[] = JSON.parse(fileContent);

        // 2. Add new article to the beginning
        articles.unshift(article);

        // 3. Write back to file
        await fs.writeFile(DATA_FILE_PATH, JSON.stringify(articles, null, 2), 'utf-8');

        // 4. Revalidate cache to update UI instantly
        revalidatePath('/');
        revalidatePath('/articles');

        return { success: true };
    } catch (error) {
        console.error('Failed to save article:', error);
        return { success: false, message: 'Failed to save article to database.' };
    }
}
