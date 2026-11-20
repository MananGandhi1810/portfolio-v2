# Portfolio Website

A modern, responsive personal portfolio website built with Next.js, showcasing projects, blog posts, and professional information.

![Portfolio Screenshot](./assets/screenshot.png)

## Features

-   **Responsive Design**: Optimized for all device sizes
-   **Dark Theme**: Clean, modern dark UI with subtle animations
-   **Project Showcase**: Highlighted projects with descriptions and links
-   **Blog Section**: Space for sharing thoughts and technical articles
-   **About Page**: Personal introduction and social links
-   **Easter Egg**: Hidden interactive feature for fun
-   **Analytics**: Integrated Vercel Analytics and Speed Insights
-   **Performance Optimized**: Built with Next.js 16 for optimal loading speeds and Server Side Rendering (SSR)

## Tech Stack

-   **Framework**: Next.js 16.0.1
-   **Language**: TypeScript
-   **Styling**: Tailwind CSS v4
-   **UI Components**: Custom components with Lucide React icons
-   **Utilities**: clsx, class-variance-authority, tailwind-merge
-   **Linting**: ESLint with Next.js configuration
-   **Analytics**: Vercel Analytics & Speed Insights
-   **Deployment**: Vercel

## Prerequisites

-   Node.js 18+
-   pnpm (recommended) or npm/yarn

## Local Development

1. **Clone the repository**

    ```bash
    git clone https://github.com/MananGandhi1810/portfolio-v2.git
    cd portfolio-v2
    ```

2. **Install dependencies**

    ```bash
    pnpm install
    # or
    npm install
    ```

3. **Start the development server**

    ```bash
    pnpm dev
    # or
    npm run dev
    ```

4. **Open your browser**

    Navigate to [http://localhost:3000](http://localhost:3000) to view the website.

### Company hiring pages

Visit `/hire/<company>` or `/hire/<company-domain>`. The company name and
its official domain share one pitch after the employer is resolved. Different
registered domains stay separate unless research identifies the same employer.
Add `?role=systems%20engineer` to tailor the pitch to a role. Role-specific pitches
are cached separately from the general company pitch. The same pitch is available
as JSON at `/api/hire/<company>?role=systems%20engineer`.
The first request researches
the company with Gemini 2.5 Flash-Lite and Google Search grounding, writes the
pitch with Gemini, and saves it in Upstash. Successful pitches
have no TTL. Resolved product and alternate names are stored as Redis aliases
for the employer and reuse the same pitch across visits. Unresolved names are cached
for 15 minutes.

Set `GEMINI_API_KEY`, `UPSTASH_REDIS_REST_URL`, and
`UPSTASH_REDIS_REST_TOKEN` in `.env.local` and in the Vercel project environment.
`GEMINI_MODEL` is optional. `HIRE_DAILY_LIMIT` defaults to 30 generation attempts
per UTC day. To regenerate a specific pitch, delete its
`hire:v1:pitch:domain:<official-domain>:<resume-version>` Redis key. Role-specific
keys add a `:role:<role-version>` suffix. Replacing
`public/Manan_Gandhi_Resume.pdf` changes the cache key automatically. Gemini reads
the public PDF directly when writing a pitch.
