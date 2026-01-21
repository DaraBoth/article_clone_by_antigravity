# Hilton Stories Clone

A Next.js 16 application that clones the core features of the [Hilton Stories](https://stories.hilton.com) website, specifically the luxury "Waldorf Astoria" aesthetic.

## Features

- **Home Page**: Featured article hero section and recent stories grid.
- **Article List**: A clean, filterable-ready grid of news releases.
- **Article Detail**: Rich text rendering with a focus on typography and readability (Serif + Sans).
- **Submission System**: A functional client-side form to contribute new stories (mocked backend).
- **Responsive Design**: Fully responsive layout using Tailwind CSS.
- **SEO Optimized**: Uses Next.js App Router metadata.

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Fonts**: Playfair Display (Serif), Geist Sans (Sans)
- **Data**: Mock API with local state (persisting during session).

## getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Run the development server**:
   ```bash
   npm run dev
   ```

3. **Open the app**:
   Visit [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

- `/app`: App Router pages and layouts.
  - `/articles`: Article list and detail pages.
  - `/submit`: Article submission page.
- `/components`: Reusable UI components.
  - `ArticleCard.tsx`: Card component for lists.
  - `Navbar.tsx` / `Footer.tsx`: Global layout components.
- `/lib`: Helper functions and mock data (`articles.ts`).
- `/types`: TypeScript interfaces (`Article`).

## Mock Data Usage

The articles are served from a local mock in `lib/articles.ts`. To add more static articles, edit this file directly. 
New articles submitted via the `/submit` page are added to the in-memory store and will appear in the specific list until the server restarts.
