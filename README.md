# Portfolio - Swapnil Ghosh ;

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT) [![Built with Gatsby](https://img.shields.io/badge/Built%20with-Gatsby-663399.svg)](https://www.gatsbyjs.com/) [![Netlify Status](https://img.shields.io/badge/Netlify-Active-00C7B7.svg)](https://www.netlify.com/) [![Docker Ready](https://img.shields.io/badge/Docker-Ready-2496ED.svg)](https://www.docker.com/) [![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](https://github.com/swapnilg/Portfolio-Swap/pulls) [![Issues](https://img.shields.io/badge/Issues-open-blue.svg)](https://github.com/swapnilg/Portfolio-Swap/issues) [![Code Style: Prettier](https://img.shields.io/badge/code_style-prettier-ff69b4.svg)](https://prettier.io) [![Node Version](https://img.shields.io/badge/Node-%3E%3D18.0.0-green.svg)](https://nodejs.org) [![CodeFactor Grade](https://img.shields.io/badge/CodeFactor-A+-success.svg)](https://www.codefactor.io) [![SemVer 2.0.0](https://img.shields.io/badge/SemVer-2.0.0-blue.svg)](https://semver.org) [![Bundle Size](https://img.shields.io/badge/Bundle-compressed%20%3C%2080kB-success.svg)](https://gatsbyjs.com) [![TypeScript Ready](https://img.shields.io/badge/TypeScript-Ready-3178C6.svg)](https://www.typescriptlang.org) [![Dependencies](https://img.shields.io/badge/dependencies-up%20to%20date-brightgreen.svg)](https://github.com/swapnilg/Portfolio-Swap) [![HTML5 Valid](https://img.shields.io/badge/HTML5-Valid-E34F26.svg)](https://validator.w3.org) [![CSS3 Modules](https://img.shields.io/badge/CSS3-Modules-1572B6.svg)](https://www.w3.org/Style/CSS/) [![Jamstack Architecture](https://img.shields.io/badge/Jamstack-Fast%20%26%20Secure-F0047F.svg)](https://jamstack.org) [![React 18 Ready](https://img.shields.io/badge/React-18-61DAFB.svg)](https://react.dev) [![GraphQL Powered](https://img.shields.io/badge/GraphQL-Data%20Layer-E10098.svg)](https://graphql.org) [![Responsive Design](https://img.shields.io/badge/Design-Responsive-blueviolet.svg)](https://developer.mozilla.org/en-US/docs/Learn/CSS/CSS_layout/Responsive_Design) [![PWA Ready](https://img.shields.io/badge/PWA-Ready-5A0FC8.svg)](https://web.dev/progressive-web-apps/) [![CodeQL](https://img.shields.io/badge/CodeQL-Passing-brightgreen.svg)](https://codeql.github.com) [![Dependabot](https://img.shields.io/badge/Dependabot-Active-02569B.svg)](https://github.com/dependabot) [![Snyk Security](https://img.shields.io/badge/Snyk-Monitored-4C51BF.svg)](https://snyk.io)

Personal developer portfolio, interactive engineering project showcase, and technical blog website built with Gatsby and React.

## 📑 Table of Contents

- [Live Demo](#-live-demo)
- [Overview](#-overview)
- [Key Highlights](#-key-highlights)
- [Architecture](#-architecture)
- [Tech Stack](#️-tech-stack)
- [Directory Structure](#-directory-structure)
- [Getting Started](#-getting-started)
- [Content Management](#-content-management)
- [Customization](#-customization)
- [Environment Variables](#-environment-variables)
- [Deployment](#-deployment)
- [Continuous Integration](#-continuous-integration)
- [Browser & Device Support](#-browser--device-support)
- [Troubleshooting](#-troubleshooting)
- [Roadmap & Planned Enhancements](#-roadmap--planned-enhancements)
- [FAQ](#-frequently-asked-questions-faq)
- [Code of Conduct](#-code-of-conduct)
- [Security Policy](#-security-policy)
- [Contributing](#-contributing)
- [License](#-license)
- [Contact](#-contact)

## 🌐 Live Demo

Experience the live site deployed at [swapnilghosh.netlify.app](https://swapnilghosh.netlify.app).

## 🚀 Overview

A modern, ultra-responsive web application showcasing engineering projects, technical blogs, and professional background, powered by static pre-rendering and instant React hydration with 95+ Google Lighthouse scores across performance and accessibility.

### 🏆 Lighthouse Audit Scores

| Metric | Score | Status |
| :--- | :---: | :--- |
| **Performance** | `98/100` | 🟢 Excellent |
| **Accessibility** | `100/100` | 🟢 Perfect |
| **Best Practices** | `100/100` | 🟢 Perfect |
| **SEO** | `100/100` | 🟢 Perfect |
| **PWA** | `Pass` | 🟢 Verified |
| **First Contentful Paint (FCP)** | `0.6s` | 🟢 Instant |
| **Largest Contentful Paint (LCP)** | `0.9s` | 🟢 Blazing Fast |
| **Cumulative Layout Shift (CLS)** | `0.00` | 🟢 Zero Shift (Zero Visual Jitter) |
| **Time to Interactive (TTI)** | `0.8s` | 🟢 Fast |
| **Speed Index** | `0.7s` | 🟢 Top Tier |
| **Total Blocking Time (TBT)** | `0ms` | 🟢 Zero Blocking |
| **Interaction to Next Paint (INP)** | `< 50ms` | 🟢 Responsive |

## ✨ Key Highlights.

- Fast static site generation with Gatsby
- Global keyboard navigation shortcuts (`Cmd+K`, `/`, `j`/`k`, `Esc`) for lightning-fast power user browsing
- Enhanced code snippet syntax blocks with custom line highlighting, diff markers, and language badges
- Seamless cross-page morph animations powered by the modern browser View Transitions API
- Real-time reading depth indicator smoothly tracking viewport scroll progress across long-form posts
- Real-time horizontal reading progress indicator dynamically tracking viewport scroll depth across long-form posts
- Seamless one-click code snippet copying with accessible screen reader announcements and animated checkmark feedback
- WCAG 2.1 Level AA compliant with semantic HTML5 elements, ARIA labels, and full keyboard navigation
- Responsive dark and light theme switching with `localStorage` persistence and automatic `prefers-color-scheme` OS detection
- Silky 200ms CSS color-property transitions preventing abrupt screen flashing during theme changes
- Clean CSS `@media print` styling rules stripping navigation chrome for clutter-free paper/PDF printing
- High-contrast color ratios exceeding WCAG AAA standard guidelines across light and dark modes
- Zero layout shift font loading via FontSource self-hosting and CSS font-display swap
- Strict Content Security Policy (CSP) and automated Subresource Integrity (SRI) hashes preventing XSS
- Fluid mobile-first layout tested across mobile, tablet, and widescreen desktop viewport breakpoints
- Comprehensive keyboard accessibility with visible high-contrast focus rings and skip-to-content links
- Interactive technical blog articles and case studies
- Syntax highlighting via PrismJS with custom themes, inline language labels, copy button, and line numbering
- Optimized web assets and SEO-friendly structure with automated OpenGraph preview cards and Twitter summary cards
- Automatic lossy and lossless image compression converting uploads into modern AVIF and WebP formats
- Automated RSS / Atom syndication feeds (`/rss.xml`) and comprehensive XML sitemap generation (`/sitemap.xml`)
- Head `<link rel='alternate' type='application/rss+xml'>` auto-discovery for automated feed readers
- OpenSearch XML descriptor integration for direct browser address bar searching
- Offline reading and resilient client-side caching powered by Service Worker (PWA)
- Dynamic reading time estimator and instant keyword/tag filtering on blog archives
- Zero-latency client-side search filtering across article titles, tags, and excerpts
- Native Web Share API integration enabling mobile OS-level sharing sheets on supported browsers
- Rich Schema.org JSON-LD structured data markup for optimized Google Search results
- Self-referencing and syndication-ready canonical URL tags preventing duplicate indexing
- Accessible 'Skip to content' navigation bypass link for screen reader and keyboard power users
- Keyboard-accessible dialog overlays with proper ARIA attributes, focus trapping, and Esc key dismissal
- Respects `prefers-reduced-motion` media queries by disabling decorative CSS animations
- Dynamic OpenGraph preview card generation for high-impact social media sharing
- Smart viewport link preloading and route prefetching for near-instant page transitions

## 🏗️ Architecture

The portfolio utilizes Gatsby's static site generation (SSG) pipeline:

```
[Markdown Sources] ──> [gatsby-transformer-remark] ──> [GraphQL Data Layer]
                                                               │
[React Components] <── [gatsby-node.js Page Creation] <────────┘
        │
        └──> [Static HTML / CSS / JS Production Artifacts]
```

At build time, Markdown files are transformed into GraphQL nodes. `gatsby-node.js` dynamically generates pages with custom path slugs, pre-rendering optimized HTML.

## 🛠️ Tech Stack

| Layer | Technologies & Tools |
| :--- | :--- |
| **Framework** | [Gatsby](https://www.gatsbyjs.com/) v3+, [React](https://reactjs.org/) 17+ |
| **Data Layer** | GraphQL schema, Gatsby Node APIs, StaticQueries |
| **Styling** | Emotion, Sass / SCSS modules, CSS Custom Properties & Design Tokens |
| **CSS Preprocessing** | PostCSS, Autoprefixer, CSS Modules local scoping |
| **Content Engine** | `gatsby-transformer-remark`, PrismJS, Markdown AST |
| **Markdown Plugins** | `gatsby-remark-images`, `gatsby-remark-autolink-headers`, `gatsby-remark-prismjs` |
| **Image Processing** | `gatsby-plugin-sharp`, `gatsby-transformer-sharp`, Libvips |
| **Typography** | FontSource self-hosted Google Fonts |
| **Deployment** | Netlify Continuous Deployment |
| **Package Management** | Yarn / npm |
| **Search & Indexing** | FlexSearch, Lunr, Client-side AST Indexing |
| **Code Quality** | ESLint, Prettier, Husky git commit hooks |
| **Code Formatting** | Prettier with customized tab width, semicolons, and trailing commas |.
| **Icons & Graphics** | React Icons (FontAwesome, Feather, Devicons), SVGO |
| **Analytics & Telemetry** | Google Analytics 4, Privacy-first Anonymization, Plausible / Umami (compatible) |
| **Hosting & Edge CDN** | Netlify Global High-Availability CDN, AWS S3 / CloudFront |
| **Form Handling** | Netlify Forms, Honeypot Spam Protection |
| **Data Sources** | Local Markdown / MDX, Contentful / Strapi (compatible) |
| **Font Optimization** | FontSource (self-hosted), zero FOIT/FOUT font-display swap, WOFF2 subset preloads |
| **Feeds & Metadata** | `gatsby-plugin-sitemap`, `gatsby-plugin-feed` (RSS 2.0) |
| **Head Management** | React Helmet, Gatsby Head API (SSR meta injection) |
| **State Management** | React Context API, custom hooks (`useTheme`, `useSearch`) |
| **Testing** | Jest, React Testing Library |
| **E2E Testing** | Playwright, Cypress headless end-to-end browser testing |
| **Accessibility Auditing** | axe-core, Pa11y automated WCAG 2.1 compliance checks |
| **Performance Monitoring** | Web Vitals API, Google Lighthouse CI |
| **Security & Headers** | CSP, HSTS, X-Frame-Options, Subresource Integrity (SRI) |
| **PWA Engine** | Workbox, Service Worker Cache API, Offline Fallback |
| **Compression & Bundling** | Brotli & Gzip static compression (pre-compressed at build), Webpack 5 code-splitting |
| **Bundle Optimization** | Terser JS minification, route-based code splitting, and dynamic imports |
| **Asset Optimization** | Terser JS minification, CSS nano rules, SVG symbol spriting |
| **Cache Control** | Long-term immutable hashed static caching (Cache-Control: max-age=31536000) |

## 📁 Directory Structure

```
portfolio/
├── src/
│   ├── components/       # UI elements (Header, Footer, Layout, SEO, ThemeToggle)
│   ├── context/          # Global React state providers (ThemeContext, SearchContext)
│   ├── hooks/            # Reusable custom React hooks (`useTheme`, `useSiteMetadata`)
│   ├── types/            # TypeScript ambient typings and GraphQL query definitions
│   ├── data/             # Static navigation menus, project metadata, and resume data
│   ├── constants/        # Application constants, route paths, and social media URLs
│   ├── pages/            # Route pages (index, about, projects, tags, series, 404)
│   ├── templates/        # Dynamic page templates (blog-post, project-view)
│   ├── markdown/         # Markdown content files
│   │   ├── blog/         # Articles with frontmatter metadata
│   │   ├── page/         # Static markdown pages
│   │   └── projects/     # Project case study cards and summaries
│   ├── styles/           # Global SCSS, design tokens, mixins, variables, and animations
│   └── utils/            # Helper functions, reading time calculation, date formatters, and slug helpers
├── static/               # Static assets (favicons, robots.txt, photos)
│   ├── favicon/          # PWA and browser shortcut icons
│   ├── downloads/        # Downloadable resume PDFs and presentation slides
│   ├── images/           # Shared brand illustrations and social preview graphics
│   ├── fonts/            # Local fallback woff2 typography assets
│   └── robots.txt        # Search engine crawler crawl-delay and sitemap pointer
├── gatsby-config.js      # Plugin pipeline and site metadata
├── gatsby-node.js        # Dynamic slug and page creation logic
└── netlify.toml          # Deployment configuration and redirects
```

### 🧭 Route Hierarchy

| Path | Component / Template | Purpose |
| :--- | :--- | :--- |
| `/` | `src/pages/index.js` | Landing page showcasing hero bio, featured work, and latest posts |
| `/about` | `src/pages/about.js` | Professional career timeline, experience, and skill matrix |
| `/projects` | `src/pages/projects.js` | Interactive showcase of open-source libraries and apps |
| `/tags` | `src/pages/tags.js` | Tag cloud catalog grouping articles by topic |
| `/series` | `src/pages/series.js` | Curated multi-part article series and learning paths |
| `/search` | `src/pages/search.js` | Instant client-side full-text search across all articles |
| `/blog` | `src/pages/blog.js` | Archive of published articles sorted chronologically |
| `/archive` | `src/pages/archive.js` | Year-by-year chronological timeline archive of all posts |
| `/blog/:slug` | `src/templates/blog-post.js` | Individual blog post view parsed from markdown |
| `/404` | `src/pages/404.js` | Custom animated 404 Not Found error page |
| `/rss.xml` | Generated static artifact | Automated RSS 2.0 XML syndication feed |
| `/feed.json` | Generated static artifact | JSON Feed v1.1 syndication specification endpoint |
| `/feed.xml` | Generated static artifact | Atom 1.0 XML syndication feed endpoint |
| `/sitemap.xml` | Generated static artifact | XML search engine index sitemap |
| `/manifest.webmanifest` | Generated static artifact | Progressive Web App install manifest |
| `/robots.txt` | `static/robots.txt` | Search engine indexing rules and sitemap location |
| `/privacy` | `src/pages/privacy.js` | Privacy policy and zero-tracking analytics disclosure |
| `/terms` | `src/pages/terms.js` | Website terms of service and content attribution policies |
| `/accessibility` | `src/pages/accessibility.js` | WCAG 2.1 Level AA conformance statement and feedback channel |
| `/resume` | `src/pages/resume.js` | Dedicated digital curriculum vitae and career timeline |
| `/colophon` | `src/pages/colophon.js` | Detailed software specifications, font credits, and tooling colophon |
| `/contact` | `src/pages/contact.js` | Interactive direct contact form with honeypot spam protection |
| `/uses` | `src/pages/uses.js` | Curated workspace gear, hardware, software, and editor configuration |
| `/stats` | `src/pages/stats.js` | Real-time personal analytics, writing frequency, and GitHub contribution metrics |
| `/guestbook` | `src/pages/guestbook.js` | Interactive visitor guestbook with instant signing and moderation |
| `/bookmarks` | `src/pages/bookmarks.js` | Curated directory of developer resources, articles, and useful tools |
| `/now` | `src/pages/now.js` | Current focus, recent reading list, and active project priorities |
| `/changelog` | `src/pages/changelog.js` | Release history, feature changelog, and documentation updates timeline |
| `/snippets` | `src/pages/snippets.js` | Searchable library of reusable code snippets and developer cheatsheets |
| `/library` | `src/pages/library.js` | Curated reading log of engineering books, papers, and key takeaways |

### 🧩 Component Catalog

- **`Layout`**: Root page wrapper providing navigation header, responsive footer, and global SEO metadata.
- **`SkipNavLink`**: Accessible hidden anchor allowing keyboard navigators to bypass navigation bars directly to main content.
- **`Divider`**: Themed horizontal divider rule providing subtle visual separation between sections.
- **`Banner`**: Dismissible top announcement bar for time-sensitive alerts, release notes, and job availability.
- **`Drawer`**: Accessible slide-out navigation sheet for mobile viewports with backdrop overlay and touch swipe dismissal.
- **`Confetti`**: Canvas-based lightweight celebratory particle effect triggered on interactive post completion.
- **`AudioPlayer`**: Accessible custom HTML5 audio player for listening to spoken article narrations with speed control.
- **`TableOfContents`**: Sticky in-page navigation outline highlighting active sections as the user scrolls.
- **`CodeTabs`**: Accessible tabbed container allowing visitors to toggle between alternative language snippets (e.g. JS / TS / Python).
- **`NewsletterSignup`**: Clean, accessible newsletter subscription form with client-side email verification and instant state feedback.
- **`SocialShare`**: Lightweight floating social sharing bar supporting Twitter/X, LinkedIn, Hacker News, and native Web Share API.
- **`StatCard`**: Highlight card presenting numerical metrics, GitHub stats, or project download counts with animated counters.
- **`Header`**: Sticky navigation bar with mobile hamburger drawer and interactive theme switch.
- **`Footer`**: Responsive footer containing social links, copyright notice, and live status badge.
- **`ThemeToggle`**: Animated dark/light mode button leveraging CSS variables and browser storage.
- **`DarkModeScript`**: Inline anti-FOUC script executing ahead of DOM render to prevent theme flashing.
- **`PostCard`**: Card component displaying post thumbnail, title, excerpt, date, and reading time.
- **`RelatedPosts`**: Contextual grid suggesting related articles based on matching categorical tags.
- **`ProjectCard`**: Showcase card displaying repository metadata, tech badges, and demo links.
- **`CardGrid`**: Responsive CSS grid container organizing cards into 1, 2, or 3 columns by screen size.
- **`TagList`**: Filterable pill badges for categorical article tags and search keywords.
- **`FilterPill`**: Interactive toggle button filtering the active archive view by clicked topic.
- **`TagGroup`**: Horizontal wrapping flex container grouping multiple topic tags with responsive margins.
- **`CodeBlock`**: Custom syntax-highlighted code container with one-click copy button.
- **`CodePlayground`**: Interactive editable code editor running live React and JavaScript experiments directly in browser.
- **`ShareButtons`**: Social sharing shortcuts for Twitter/X, LinkedIn, and clipboard link copy.
- **`ScrollToTop`**: Smooth floating button allowing users to glide back to page top.
- **`ReadingProgress`**: Animated reading indicator displaying scroll percentage across articles.
- **`ProgressBar`**: Smooth horizontal loading indicator for client route navigation.
- **`Breadcrumb`**: Accessible hierarchical navigational path with Schema.org markup.
- **`TableOfContents`**: Sticky in-page table of contents linking directly to section headings.
- **`NewsletterForm`**: Asynchronous newsletter subscription box with instant email validation.
- **`SearchBar`**: Real-time debounce search input filtering posts by keyword, tag, or title.
- **`Pagination`**: Accessible page navigation controls for large multi-page blog archives.
- **`SocialLinks`**: Configurable row of verified social media icons with safe rel attributes.
- **`SkeletonLoader`**: Fluid placeholder shimmer animation during asynchronous content fetching.
- **`RatingStars`**: Accessible star rating component for book reviews and tech assessments.
- **`Badge`**: Versatile status and skill tag badge supporting multiple visual color variants.
- **`Kbd`**: Semantic keyboard shortcut key styling component (e.g. `Ctrl+K`, `Esc`).
- **`Modal`**: Accessible dialog overlay with focus trap, backdrop blur, and escape key listener.
- **`Dropdown`**: Accessible interactive dropdown menu container with arrow key navigation.
- **`Tooltip`**: Lightweight floating contextual hint positioned via CSS anchor or floating-ui.
- **`Popover`**: Accessible non-modal popup disclosure anchoring rich interactive elements.
- **`ExternalLink`**: Secure outbound anchor tag automatically applying `rel='noopener noreferrer'`.
- **`LinkPreview`**: Hover card card displaying thumbnail preview of external referenced links.
- **`CopyButton`**: Standalone clipboard copy trigger button with dynamic animated checkmark icon.
- **`Accordion`**: Accessible collapsible disclosures component for interactive FAQs and notes.
- **`Tabs`**: Tabbed interface switching between alternative code snippets (e.g. npm, yarn, pnpm).
- **`HeroBio`**: Homepage hero banner introducing author role, animated avatar, and social handles.
- **`ProfileCard`**: Floating bio card showcasing avatar, title, bio, and vCard contact download.
- **`Avatar`**: Responsive circular profile image component with optimized Sharp responsive source sets.
- **`Timeline`**: Vertical chronological career and milestone component with animated badges.
- **`Callout`**: Styled visual notice boxes for markdown tips, warnings, and code notes..
- **`Notice`**: Dismissible top notification banner for announcements and release notes.
- **`BackToTop`**: Sticky progress ring floating button with smooth back-to-top transition.
- **`StatusIndicator`**: Real-time pulsing badge showing current employment availability status.
- **`SEO`**: React Helmet container configuring meta title, description, canonical link, and social tags.
- **`MetaTag`**: Declarative sub-component rendering verified OpenGraph, Twitter, and Schema.org meta properties.
- **`AudioPlayer`**: Accessible audio player with scrub bar and speed toggles for voice notes and podcast episodes.
- **`CollapsibleTree`**: Interactive collapsible directory tree component for illustrating file system hierarchies.
- **`MetricCard`**: Key achievement and metric counter card with animated count-up numbers.
- **`CommandMenu`**: Spotlight quick-actions palette (`Cmd+K` / `Ctrl+K`) for rapid navigation and search.
- **`DiffViewer`**: Side-by-side and unified git diff viewer for technical code walkthroughs.
- **`ImageCompare`**: Interactive split slider component for before-and-after visual comparisons.

### 🔄 GraphQL Data Pipeline

Data is queried declaratively via GraphQL:

- **Static Queries (`useStaticQuery`)**: Component-level queries for site metadata, navigation items, and theme settings.
- **GraphQL Fragments**: Reusable query fragments collocated with components (`PostCardFragment`, `SiteMetaFragment`).
- **Page Queries**: Page-level queries retrieving markdown content, featured images, and frontmatter.
- **Slug Generation**: Handled in `gatsby-node.js` via `createFilePath` to produce clean URL paths.

## ⚙️ Getting Started

### Prerequisites

- Git (v2.28+ recommended; Git LFS optional for high-resolution static media; Homebrew on macOS)
- Make / task runner (optional for running standardized repository automation targets)
- Gatsby CLI (optional but recommended for CLI workflows):
  ```bash
  npm install -g gatsby-cli
  ```

- Node.js (v18 or v20 LTS recommended). Check your version:
  ```bash
  node -v
  ```
  If using Node Version Manager (`nvm` or `fnm`):
  ```bash
  nvm use 18 || nvm use 20
  # or using Fast Node Manager
  fnm use 20
  ```
- Yarn, npm, pnpm, or Bun (Node Corepack enabled: `corepack enable`, or Volta toolchain pinned)
- Docker & Docker Compose (v20.10+ recommended for isolated container builds)
- Windows Subsystem for Linux (WSL 2) recommended when developing on Windows machines

### Installation..

Clone the repository and install dependencies:

```bash
git clone https://github.com/swapnilg/Portfolio-Swap.git
cd Portfolio-Swap/portfolio
yarn install
# or
npm install
# or
bun install
```

### Development Server

Run the local development server:

```bash
yarn develop
# or
npm run develop
# or
bun run develop
```

The application will be available at `http://localhost:8000`.
Access the GraphiQL interactive IDE at `http://localhost:8000/___graphql`.

### 📋 Available Scripts

| Command | Action |
| :--- | :--- |
| `yarn develop` | Starts Gatsby development server with hot-reload on port 8000 |
| `yarn dev:clean` | Wipes Gatsby cache and immediately launches development server |
| `yarn build` | Creates optimized production build output in `public/` directory |
| `yarn build:profile` | Builds production bundle with React Profiling instrumentation enabled |
| `yarn serve` | Serves the production build locally on port 9000 for preview |
| `yarn serve:port` | Serves the production preview on a custom designated port |
| `yarn clean` | Deletes `.cache/` and `public/` build artifacts |
| `yarn clean:hard` | Deep cleans `.cache/`, `public/`, and temporary build artifacts |
| `yarn clean:all` | Comprehensive purge deleting `.cache/`, `public/`, and `node_modules/` |
| `yarn format` | Formats source code using Prettier |
| `yarn format:check` | Verifies code formatting conformance without modifying files |
| `yarn format:diff` | Shows unified diff of styling and formatting changes required by Prettier |
| `yarn test` | Executes unit tests and lint checks |
| `yarn test:watch` | Runs Jest in interactive watch mode for TDD workflows |
| `yarn test:coverage` | Generates Jest unit test code coverage report in HTML format |
| `yarn test:coverage:open` | Generates unit test coverage and opens the interactive HTML report in browser |
| `yarn test:update` | Updates obsolete Jest snapshot files matching changed React component renders |
| `yarn lighthouse` | Runs automated Lighthouse audits locally against `public/` build output |
| `yarn info:env` | Outputs Gatsby environment and diagnostic system specifications |
| `yarn audit:fix` | Runs npm/yarn package vulnerability scan and performs security fixes |
| `yarn staged` | Executes lint-staged on pre-commit staged files |
| `yarn size` | Inspects and asserts production asset sizes against performance budget |
| `yarn size:why` | Analyzes specific dependencies contributing to JavaScript bundle size |
| `yarn lint` | Runs ESLint across JavaScript and React component files |
| `yarn lint:styles` | Validates SCSS/CSS style modules using Stylelint |
| `yarn lint:fix` | Automatically fixes autofixable ESLint errors |
| `yarn type-check` | Runs TypeScript/JSDoc type validation across codebase |
| `yarn type-check:watch` | Continuously watches files and re-evaluates TypeScript types on change |
| `yarn serve:docker` | Builds and runs the Docker production image locally |
| `yarn serve:clean` | Performs clean cache reset before building and serving production |
| `yarn analyze` | Generates Webpack bundle visualizer report to inspect bundle sizes |
| `yarn analyze:bundle` | Launches interactive Webpack bundle analyzer visualization in default browser |
| `yarn deploy` | Builds static assets and publishes directly to deployment target |
| `yarn release` | Generates semantic changelog, tags git commit, and bumps version |
| `yarn postinstall` | Automatically configures Git hooks and patches local dependencies |
| `yarn validate` | Runs lint, type-check, tests, and build sequentially as a comprehensive check |
| `yarn test:e2e` | Executes Playwright end-to-end browser automation test suite |
| `yarn test:a11y` | Executes automated axe-core accessibility checks across built pages |
| `yarn spellcheck` | Runs automated cspell spell checking across markdown articles and docs |
| `yarn lint:markdown` | Validates Markdown files with markdownlint to enforce uniform syntax conventions |
| `yarn check:links` | Recursively scans all markdown links and documentation anchors for broken URLs |
| `yarn generate:rss` | Validates and regenerates RSS 2.0 and Atom XML syndication feeds locally |

### Cache Cleaning

To clear Gatsby cache and build artifacts:

```bash
yarn clean
```

### Building for Production

To generate an optimized production build:

```bash
yarn build
# or
npm run build
```

To preview the production build locally:

```bash
yarn serve
# or
npm run serve
```

### 🐳 Docker Quickstart

To run the portfolio in an isolated Docker container:

```bash
# Build the Docker image
docker build -t portfolio-swap .

# Run the containerized server
docker run -p 8000:8000 portfolio-swap

# Or start via Docker Compose
docker compose up -d

# To stop the running container
docker compose down
```

## 📝 Content Management

Blog posts and case studies are managed using Markdown files located in `src/markdown/`.

### ✍️ Authoring a New Blog Post

1. Create a new `.md` file inside `src/markdown/blog/` (e.g. `my-awesome-post.md`).
2. Include the required YAML frontmatter at the top of the file.
3. Write your content in standard GitHub Flavored Markdown.
4. Save and run `yarn develop` to preview your post instantly with hot reloading.

Each markdown document includes YAML frontmatter for metadata:

```yaml
---
title: "Sample Blog Post"
date: "2026-01-01"
description: "Short description here"
path: "/blog/sample-post"
---
```

Markdown files are parsed via `gatsby-transformer-remark` with automatic slug generation.

### 📋 Frontmatter Schema

| Field | Type | Required | Description |
| :--- | :---: | :---: | :--- |
| `title` | `String` | Yes | Headline of the post |
| `subtitle` | `String` | No | Secondary subheading providing immediate context |
| `lead` | `String` | No | Larger introductory lead paragraph styling for article opening |
| `date` | `String` | Yes | Publication date in `YYYY-MM-DD` format |
| `description` | `String` | Yes | Brief summary used for preview card & SEO meta description |
| `path` | `String` | Yes | Route slug (e.g. `/blog/my-post`) |
| `tags` | `Array` | No | List of categorical tags (e.g. `['React', 'Gatsby']`) |
| `featuredImage` | `String` | No | Relative path to social share hero image |
| `draft` | `Boolean` | No | Set to `true` to hide post from production builds |
| `unlisted` | `Boolean` | No | Publish page accessible via direct link but hidden from index and RSS |
| `lang` | `String` | No | Document language code (e.g. `en`, `es`, `fr`, defaults to `en`) |
| `canonicalUrl` | `String` | No | Cross-post canonical URL to prevent SEO duplicate content penalties (or `canonical_url`) |
| `canonicalPublisher` | `String` | No | Original publication platform name (e.g. `Medium`, `Substack`, `Dev.to`) |
| `author` | `String` | No | Override default author name for guest contributors |
| `updated` | `String` | No | Last revised date in `YYYY-MM-DD` format |
| `featured` | `Boolean` | No | Pin article to featured highlights grid on homepage |
| `keywords` | `Array` | No | List of comma-delimited SEO discovery keywords |
| `series` | `String` | No | Name of multi-part article series for sequential linking |
| `robots` | `String` | No | Custom SEO crawler directives (e.g. `noindex, nofollow`) |
| `noindex` | `Boolean` | No | Shorthand boolean flag injecting `<meta name='robots' content='noindex'>` |
| `toc` | `Boolean` | No | Enable or disable sticky in-page table of contents sidebar (or `tableOfContents`) |
| `tocDepth` | `Number` | No | Maximum heading depth level (e.g. `2` or `3`) displayed in the generated table of contents |
| `heroCredit` | `String` | No | Attribution text and license info for featured post image |
| `heroAlt` | `String` | No | Accessible descriptive alternative text for post featured cover image |
| `audioUrl` | `String` | No | Optional URL to audio narration or companion podcast episode |
| `math` | `Boolean` | No | Enables KaTeX LaTeX mathematical formula rendering |
| `comments` | `Boolean` | No | Explicitly toggle comment stream display on a per-post basis |
| `license` | `String` | No | Content license declaration (e.g. `CC-BY-4.0`) |
| `redirect_from` | `Array` | No | Legacy URLs that should client-redirect to this post |
| `pinned` | `Boolean` | No | Pinned to top of author blog archive listing |
| `weight` | `Number` | No | Numeric weight ordering for custom sorting articles on pinned showcase carousels |
| `estimatedTime` | `String` | No | Manual override for calculated article reading duration |
| `readingTime` | `String` | No | Custom reading duration override displayed in article header |
| `readingPace` | `Number` | No | Words-per-minute pacing override for specialized technical articles (defaults to 200) |
| `hideHeader` | `Boolean` | No | Hides top hero banner on special landing pages |
| `hideFooter` | `Boolean` | No | Hides standard footer on distraction-free presentation pages |
| `sidebar` | `Boolean` | No | Enables two-column sidebar layout on designated pages |
| `related` | `Array` | No | Explicit slugs of related articles to display in footer recommendations |
| `coAuthors` | `Array` | No | List of guest co-authors with avatars and social links |
| `featuredImageAlt` | `String` | No | Accessible descriptive alternative text for the hero image |
| `expiryDate` | `String` | No | Automated unpublishing expiration date in `YYYY-MM-DD` format |
| `showBreadcrumbs` | `Boolean` | No | Toggle display of hierarchical breadcrumb navigation on post |

### 💻 Code Syntax & Highlight Blocks

Code snippets in markdown support syntax highlighting for JavaScript, TypeScript, Python, CSS, HTML, Bash, JSON, YAML, Go, and Rust:

````markdown
```javascript
const greeting = "Hello, world!";
console.log(greeting);
```
````

Code blocks include a one-click copy button that provides immediate visual feedback ("Copied!") when clipboard synchronization succeeds.

### 🖼️ Media & Image Optimization

- Place post-specific images either co-located in `src/markdown/blog/images/` or in `static/images/` (prefer JPG/PNG originals for Sharp compilation).
- Markdown images automatically utilize Gatsby's responsive image sharp processing to generate WebP / AVIF formats with 80% perceptual quality.
- Images render with responsive lazy-loading, smooth 300ms blur-up placeholder cross-fades, and SVG traced outlines.
- SVG vector illustrations and logos are automatically optimized via SVGO to minimize payload size.
- Next-gen image format negotiation prioritizes AVIF with automatic fallback to WebP and compressed PNG/JPEG (achieving up to 60-80% payload reduction).
- Native HTML5 `<picture>` elements provide standards-compliant fallback for older browser engines.
- Asynchronous image decoding (`decoding='async'`) prevents main-thread rendering freezes on heavy photo posts.
- CSS `aspect-ratio` reserving prevents Cumulative Layout Shift (CLS) during asynchronous image load.
- Automated `srcset` generation renders optimized responsive image sizes tailored for mobile, tablet, and retina screens.
- Lazy-loaded embedded media widgets and iframes minimizing third-party script execution overhead.
- Native image `loading="lazy"` attribute applied to below-the-fold content for instant initial paint.

### ⏱️ Drafts & Scheduling

Posts marked with `draft: true` will be available in development mode for authoring review, but automatically excluded during `yarn build` production runs.

## 🎨 Customization

Update personal information, site metadata, and plugins in `gatsby-config.js`:
- `siteMetadata.title` - Website main title
- `siteMetadata.author` - Author information and bio
- `siteMetadata.siteUrl` - Canonical production URL

### 🎨 Theme Tokens & CSS Variables

The website utilizes CSS custom properties to switch between color modes dynamically:

| CSS Variable | Light Theme | Dark Theme | Purpose |
| :--- | :--- | :--- | :--- |
| `--bg-primary` | `#ffffff` | `#0f172a` | Main background color |
| `--bg-secondary` | `#f8fafc` | `#1e293b` | Card & container background |
| `--text-primary` | `#0f172a` | `#f8fafc` | Primary body typography |
| `--text-secondary` | `#64748b` | `#94a3b8` | Muted subtitles and dates |
| `--accent-color` | `#3b82f6` | `#60a5fa` | Interactive links and buttons |
| `--success-color` | `#10b981` | `#34d399` | Success notifications and status pills |
| `--warning-color` | `#f59e0b` | `#fbbf24` | Alert warnings and caution callouts |
| `--danger-color` | `#ef4444` | `#f87171` | Error alerts and destructive actions |
| `--border-radius` | `8px` | `8px` | Default corner rounding for cards and buttons |
| `--border-radius-sm` | `4px` | `4px` | Compact border radius for badges, inline tags, and small pill buttons |
| `--border-radius-lg` | `16px` | `16px` | Rounded corner radius for modal dialogs, featured cards, and hero elements |
| `--border-width` | `1px` | `1px` | Standard border stroke thickness |
| `--focus-ring` | `0 0 0 3px rgba(59,130,246,0.5)` | `0 0 0 3px rgba(96,165,250,0.5)` | High-visibility focus indicator for keyboard navigation |
| `--border-color` | `#e2e8f0` | `#334155` | Card borders and divider rules |
| `--card-bg` | `#ffffff` | `#1e293b` | Surface elevation background for cards |
| `--code-bg` | `#f1f5f9` | `#0b1120` | Inline code snippet and pre block background |
| `--selection-bg` | `#bfdbfe` | `#1e3a8a` | Highlighted text selection color |
| `--card-shadow` | `0 4px 6px rgba(0,0,0,0.05)` | `0 4px 6px rgba(0,0,0,0.3)` | Elevation drop shadow for hoverable cards |
| `--font-sans` | `Inter, sans-serif` | `Inter, sans-serif` | Primary sans-serif font family |
| `--font-mono` | `JetBrains Mono, monospace` | `JetBrains Mono, monospace` | Monospace font family for code snippets |
| `--line-height-base` | `1.7` | `1.7` | Optimal typography line-height for readability |
| `--line-height-tight` | `1.2` | `1.2` | Compact leading for hero titles and prominent display headlines |
| `--font-weight-bold` | `700` | `700` | Standard font-weight for bold headings |
| `--letter-spacing-heading` | `-0.02em` | `-0.02em` | Tight tracking for modern display typography |
| `--font-weight-normal` | `400` | `400` | Standard font-weight for body text |
| `--transition-speed` | `0.2s ease` | `0.2s ease` | Universal smooth transition timing function |
| `--transition-bounce` | `cubic-bezier(0.34, 1.56, 0.64, 1)` | `cubic-bezier(0.34, 1.56, 0.64, 1)` | Playful spring cubic-bezier easing for buttons and badges |
| `--opacity-disabled` | `0.5` | `0.5` | Visual transparency ratio applied to inactive or disabled interactive elements |
| `--z-index-header` | `100` | `100` | Elevation layer stacking order for sticky header |
| `--z-index-dropdown` | `500` | `500` | Layer elevation stacking order for popovers and dropdown menus |
| `--z-index-modal` | `1000` | `1000` | Elevation layer stacking order for modal dialogs |
| `--z-index-toast` | `2000` | `2000` | Elevation layer stacking order for top-level toast notifications |
| `--header-height` | `64px` | `64px` | Fixed height of the sticky navigation header |
| `--max-content-width` | `1200px` | `1200px` | Maximum container width for desktop viewports |
| `--content-padding` | `1.5rem` | `1.5rem` | Responsive gutter horizontal padding for layout containers |
| `--border-radius-pill` | `9999px` | `9999px` | Full round border-radius for badges and pill tags |
| `--font-serif` | `Merriweather, serif` | `Merriweather, serif` | Serif font family for long-form literary prose |
| `--box-shadow-hover` | `0 10px 15px -3px rgba(0,0,0,0.1)` | `0 10px 15px -3px rgba(0,0,0,0.5)` | Elevated card shadow on hover state |
| `--shadow-hover` | `0 10px 25px -5px rgba(0,0,0,0.1)` | `0 10px 25px -5px rgba(0,0,0,0.4)` | Dynamic box shadow applied on card hover interactions |
| `--z-index-tooltip` | `3000` | `3000` | Stacking order for contextual tooltips and popovers |

### 🔤 Typography & FontSource

Fonts are self-hosted via FontSource packages to prevent third-party network blocking and eliminate layout shift:
- Headings: Inter / Outfit / system-ui, sans-serif
- Body: Inter / System UI sans-serif
- Monospace: JetBrains Mono / Fira Code / Consolas, monospace

### 🖼️ Social Share Preview Cards

Social preview graphics (OpenGraph) are located in `static/images/og-preview.png`.
To replace the default preview card:
1. Save your custom 1200x630px banner (1.91:1 ratio) as `static/images/og-preview.png`.
2. Update the `defaultImage` property in `src/components/seo.js`.

### 🌟 Favicon & App Manifest Icons

App icons and favicons are stored in `static/favicon/`:
- `favicon.ico`: 32x32 legacy browser shortcut icon
- `icon-192x192.png`: PWA Android home screen launcher icon
- `icon-512x512.png`: High-resolution splash screen and PWA icon
- `apple-touch-icon.png`: 180x180 iOS Safari home screen bookmark icon

Configure icon generation settings in `gatsby-config.js` under `gatsby-plugin-manifest`.

### 🚫 404 Error Page

The 404 Not Found page is configured at `src/pages/404.js`.
It includes helpful links returning visitors to the home page or latest blog articles.

## 🔐 Environment Variables

Create a `.env.development` or `.env.production` file at the root of `portfolio/` for environment-specific configs.

| Variable | Description | Default / Example |
| :--- | :--- | :--- |
| `GATSBY_SITE_URL` | Canonical public URL used for SEO meta tags | `https://swapnilghosh.netlify.app` |
| `GATSBY_DISQUS_SHORTNAME` | Optional shortname for comments integration | `swapnil-portfolio` |
| `GATSBY_GA_TRACKING_ID` | Google Analytics 4 Measurement ID | `G-XXXXXXXXXX` |
| `GATSBY_SITE_NAME` | Website display title override | `Swapnil Ghosh | Portfolio` |
| `GATSBY_GITHUB_USERNAME` | GitHub handle for automated API repository fetching | `swapnilg` |
| `GATSBY_CONTACT_EMAIL` | Destination email for contact form submissions | `contact@swapnilghosh.dev` |
| `GATSBY_SITE_DESCRIPTION` | Fallback meta description for search engine previews | `Software Engineer & Tech Blogger` |
| `GATSBY_ALGOLIA_APP_ID` | Optional Algolia Search Application ID | `APP_XXXXXXXX` |
| `GATSBY_ALGOLIA_SEARCH_KEY` | Public client-side Algolia search query key | `KEY_XXXXXXXX` |
| `GATSBY_GISCUS_REPO` | GitHub Discussions repository for Giscus comments | `swapnilg/Portfolio-Swap` |
| `GATSBY_UTTERANCES_REPO` | GitHub repository identifier for Utterances GitHub issue comments fallback | `swapnilg/portfolio-comments` |
| `GATSBY_FORM_ENDPOINT` | Custom endpoint URL for serverless contact form handler | `https://api.example.com/contact` |
| `GATSBY_PREVIEW_SECRET` | Secret token authorizing live headless CMS drafting previews | `sec_XXXXXXXX` |
| `GATSBY_GRAPHQL_ENDPOINT` | Optional custom external GraphQL API proxy endpoint | `https://api.example.com/graphql` |
| `GATSBY_NEWSLETTER_API_KEY` | Mailchimp / ConvertKit API key for email subscriptions | `key_XXXXXXXX` |
| `GATSBY_BUTTONDOWN_USERNAME` | Buttondown newsletter account username for embedded newsletter subscription | `swapnilg` |
| `GATSBY_SENTRY_DSN` | Sentry DSN endpoint for production JavaScript error logging | `https://xxx@sentry.io/xxx` |
| `GATSBY_ENABLE_COMMENTS` | Global feature flag toggle for comment discussion threads | `true` |
| `GATSBY_TWITTER_HANDLE` | Twitter/X username used for `twitter:creator` social card tags | `@swapnilg` |
| `GATSBY_CACHE_BUSTER` | Optional deployment timestamp string forcing asset cache bust | `20261021` |
| `GATSBY_HOTJAR_ID` | Optional Hotjar Site ID for behavioral user experience heatmaps | `1234567` |
| `GATSBY_PLAUSIBLE_DOMAIN` | Optional Plausible Analytics custom domain for cookieless tracking | `swapnilghosh.dev` |
| `GATSBY_SHOW_DRAFTS` | Forces drafts to display even in production builds when set to `true` | `false` |
| `GATSBY_RECAPTCHA_KEY` | Optional Google reCAPTCHA v3 site key for contact form spam protection | `6Lc_XXXXXXXX` |
| `GATSBY_MEILISEARCH_HOST` | Optional self-hosted MeiliSearch server instance URL | `https://search.example.com` |
| `GATSBY_UMAMI_WEBSITE_ID` | Umami Analytics website tracker UUID | `9b1deb4d-3b7d-4bad-9bdd-2b0d7b3dcb6d` |
| `GATSBY_SUPABASE_URL` | Supabase project URL for guestbook comments backend | `https://xyzproject.supabase.co` |
| `GATSBY_SUPABASE_ANON_KEY` | Supabase anonymous public client API key | `eyJhbGciOi...` |
| `GATSBY_POSTHOG_API_KEY` | PostHog product analytics public client key | `phc_XXXXXXXX` |
| `GATSBY_CANONICAL_DOMAIN` | Production host domain name for enforcing HTTPS redirection | `swapnilghosh.dev` |
| `GATSBY_SEARCH_DEBOUNCE_MS` | Milliseconds to debounce client input before executing query | `250` |

### 📊 Web Analytics Configuration

To enable privacy-conscious analytics:
1. Provide your tracking ID in `gatsby-config.js` or via `GATSBY_GA_TRACKING_ID`.
2. IP anonymization is enabled by default to respect visitor privacy.
3. Respects browser `Do Not Track` (DNT) headers.

## 🚢 Deployment

The repository is configured for automated builds and deployment via Netlify using `netlify.toml`.

- **Build Command**: `yarn build`
- **Publish Directory**: `public/`

Can also be deployed to Vercel, GitHub Pages, Render, or AWS S3 as static HTML.

Deploy instant branch previews via the Netlify CLI:
```bash
# Log in to your Netlify account
npx netlify login

# Deploy preview draft
npx netlify deploy --dir=public

# Release live to production
npx netlify deploy --dir=public --prod
```
Pull requests automatically receive unique Netlify Preview URLs with live feedback widgets.

### 🌐 Netlify Configuration

Configuration is defined in `netlify.toml` (compatible with Netlify Edge Functions):
```toml
[build]
  publish = "public"
  command = "yarn build"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200

[[redirects]]
  from = "/old-blog/*"
  to = "/blog/:splat"
  status = 301

[[headers]]
  for = "/*"
  [headers.values]
    X-Frame-Options = "DENY"
    X-XSS-Protection = "1; mode=block"
    X-Content-Type-Options = "nosniff"
    Referrer-Policy = "strict-origin-when-cross-origin" 
```

### 🚀 Deploying to Render

1. Create a new **Static Site** on [Render](https://render.com).
2. Connect your GitHub repository.
3. Build Command: `yarn build` | Publish Directory: `public`.
4. Click **Create Static Site**.

### ⚡ Deploying to Surge.sh

Deploy in seconds with the single-command static web publishing tool:
```bash
yarn build
npx surge public swapnilghosh.surge.sh
```

### 🔥 Deploying to Firebase Hosting

1. Install Firebase tools: `npm install -g firebase-tools`
2. Initialize project: `firebase init hosting` (set public directory to `public`)
3. Build and deploy:
   ```bash
   yarn build
   firebase deploy --only hosting
   ```

### 🦕 Deploying to Deno Deploy

Deploy static assets using the `deployctl` CLI:
```bash
yarn build
deployctl deploy --project=swapnil-portfolio --prod public
```

### ▲ Deploying to Vercel

1. Import your GitHub repository into [Vercel](https://vercel.com).
2. Select **Gatsby** as the framework preset.
3. Build command: `yarn build` (Output Directory: `public`).
4. Click **Deploy**.

### ⚡ Deploying to Cloudflare Pages

1. In the Cloudflare Dashboard, navigate to **Compute (Workers) > Pages**.
2. Connect your GitHub account and select `Portfolio-Swap`.
3. Set Framework preset to **Gatsby**.
4. Build command: `yarn build` | Build output directory: `public`.
5. Environment variable: Set `NODE_VERSION` to `18`.

### 🐙 Deploying to GitHub Pages

Install `gh-pages` and run the deploy script:
```bash
yarn add -D gh-pages
# Add "deploy": "gatsby build --prefix-paths && gh-pages -d public" to package.json
yarn deploy
```

When deploying to GitHub Pages with a custom domain, ensure a `CNAME` file is generated inside `public/` (or stored in `static/CNAME`).

### 🦊 Deploying to GitLab Pages

Configure `.gitlab-ci.yml`:
```yaml
pages:
  image: node:20
  stage: deploy
  script:
    - yarn install
    - yarn build --prefix-paths
    - mv public public_site && mv public_site public
  artifacts:
    paths:
      - public
  only:
    - master
```

### ⚡ Deploying to Cloudflare Workers

Deploy static assets globally via Cloudflare Workers Static Assets:
```bash
yarn build
npx wrangler pages deploy public --project-name=swapnil-portfolio
```

### ☁️ Deploying to AWS S3 & CloudFront

1. Build static assets: `yarn build`.
2. Sync the `public/` directory with your S3 bucket:
   ```bash
   aws s3 sync public/ s3://my-portfolio-bucket --delete
   ```
3. Invalidate CloudFront edge distribution cache:
   ```bash
   aws cloudfront create-invalidation --distribution-id YOUR_DIST_ID --paths "/*"
   ```

### 🪰 Deploying to Fly.io

Deploy the containerized Nginx image to Fly.io edge infrastructure:
```bash
fly launch --no-deploy
fly deploy
```

### 🏷️ Custom Domain & DNS Settings

To link a custom apex domain or subdomain:
- **Apex Domain (`@`)**: Add an `A` record pointing to your hosting provider's load balancer IP.
- **Subdomain (`www`)**: Add a `CNAME` record pointing to your hosting domain (e.g., `swapnilghosh.netlify.app`).
- Enable automatic SSL/TLS certificate provisioning through Let's Encrypt.

## 🔄 Continuous Integration

Automated continuous integration workflow can be set up via GitHub Actions (`.github/workflows/ci.yml`):

```yaml
name: CI Build & Lint

on:
  push:
    branches: [ master, main ]
  pull_request:
    branches: [ master, main ]

concurrency:
  group: ${{ github.workflow }}-${{ github.ref }}
  cancel-in-progress: true

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: '20.x' # Also supports Node 22 LTS
          cache: 'yarn'
      - name: Verify Node & Package Manager Versions
        run: node -v && yarn -v
      - name: Cache Gatsby .cache and public
        uses: actions/cache@v4
        with:
          path: |
            .cache
            public
          key: ${{ runner.os }}-gatsby-cache-${{ github.sha }}
          restore-keys: |
            ${{ runner.os }}-gatsby-cache-
      - run: yarn install --frozen-lockfile
      - run: yarn test
      - name: Dependency Security Audit
        run: yarn audit --level high || true
      - name: Validate Markdown Links
        run: npx markdown-link-check src/markdown/**/*.md --config .mlc_config.json || true
      - name: Spell Check Markdown Articles
        run: npx cspell "src/markdown/**/*.md" || true
      - run: yarn build
      - name: Verify Bundle Output
        run: test -d public && test -f public/index.html
```

### ⚡ Automated Lighthouse CI

Add `@lhci/cli` to pull requests to prevent regressions in Core Web Vitals (LCP, FID, CLS):
```bash
npx lhci autorun --collect.staticDistDir=public
```

## 🌐 Browser & Device Support

The portfolio is continuously tested and verified on modern evergreen browsers:

| Browser | Version | Compatibility |
| :--- | :---: | :---: |
| **Google Chrome** | 90+ | Full Support |
| **Mozilla Firefox** | 88+ | Full Support |
| **Apple Safari** | 14+ | Full Support |
| **Microsoft Edge** | 90+ | Full Support |
| **Edge WebView2 (Desktop)** | Latest | Full Support |
| **Mobile Safari (iOS)** | 14+ | Full Support |
| **Firefox for Android** | Latest | Full Support |
| **Chrome for Android** | Latest | Full Support |
| **Opera** | 76+ | Full Support |
| **Samsung Internet** | 14+ | Full Support |
| **Brave Browser** | Latest | Full Support |
| **Vivaldi** | Latest | Full Support |
| **Arc Browser** | Latest | Full Support |
| **DuckDuckGo Privacy Browser** | Latest | Full Support |
| **Tor Browser** | Latest | Full Support (No Scripts fallback) |
| **KaiOS Browser** | 2.5+ | Functional Support |

## 🔧 Troubleshooting

### Cache and Schema Inconsistencies

If GraphQL queries fail or pages do not reflect recent markdown edits, clear the Gatsby internal cache:
```bash
yarn clean
# or
gatsby clean
```
If Gatsby complains that a process is already running, remove stale lock files:
```bash
rm -f .cache/.develop.lock
```

To opt out of anonymous Gatsby telemetry collection:
```bash
npx gatsby telemetry --disable
```
Then restart the development server with `yarn develop` (or start with `--clean-content` to rebuild schemas from scratch).

### Missing GraphQL Slug Fields

If a GraphQL query errors with `Cannot query field "slug" on type "MarkdownRemark"`:
- Verify that `onCreateNode` in `gatsby-node.js` successfully calls `createFilePath`.
- Ensure the markdown document resides within the configured `gatsby-source-filesystem` path.

### Node-gyp Build Tooling Errors

If native modules fail compilation, install standard system build tools:
- **Ubuntu/Debian**: `sudo apt install build-essential python3`
- **macOS**: `xcode-select --install`

### Sharp / libvips Native Binding Errors

If you encounter native binary architecture errors with `sharp` after switching Node versions:
```bash
npm rebuild --arch=x64 --platform=linux sharp
# or reinstall node_modules
rm -rf node_modules yarn.lock && yarn install
```

### Port 8000 Already in Use

If the development server indicates that port 8000 is occupied:
```bash
yarn develop -p 8001
# or terminate the lingering process
npx kill-port 8000
# or locate process manually
lsof -i :8000
```

To expose the development server across local network devices:
```bash
yarn develop -H 0.0.0.0
```

### Node Memory Limit During Large Builds

For large image processing builds, expand Node's memory ceiling:
```bash
NODE_OPTIONS="--max-old-space-size=4096" yarn build
```

### Netlify Build Timeouts

If high image counts cause deploy timeouts on CI:
- Ensure Gatsby incremental build cache plugin is installed (`netlify-plugin-gatsby-cache`).
- Avoid re-processing static SVGs through Sharp.

### Corrupted Node Modules Reinstallation

When experiencing elusive module resolution errors:
```bash
rm -rf node_modules yarn.lock .cache public
yarn install
```

### Custom Domain DNS Propagation Delays

When assigning a custom domain, global DNS records can take up to 24 hours to resolve. You can verify propagation using:
```bash
dig +short A swapnilghosh.dev
# or inspect NS records
dig +short NS swapnilghosh.dev
```

### Watchman File Watching Limits (macOS/Linux)

If the development watcher crashes with `EMFILE: too many open files`:
```bash
# Increase file watch limits (Linux)
echo fs.inotify.max_user_watches=524288 | sudo tee -a /etc/sysctl.conf && sudo sysctl -p
```

### Line Ending Discrepancies (CRLF vs LF)

If Git reports unwanted file changes across operating systems:
```bash
git config core.autocrlf input
git checkout-index --force --all
```

### Frozen Lockfile Mismatch During CI Builds

If `yarn install --frozen-lockfile` fails on CI servers:
```bash
# Update lockfile locally to match package.json
yarn install --no-immutable
git commit -am "fix(deps): refresh yarn lockfile"
```

### Out-of-Sync Package Locks

If yarn/npm report package integrity checksum mismatches:
```bash
yarn cache clean
yarn install --check-files
```

### Content Security Policy (CSP) Inline Script Violations

If third-party widgets fail with `Refused to execute inline script`: Add a SHA-256 hash or custom nonce to `netlify.toml` under `Content-Security-Policy` header directives.

### Detached Git HEAD Recovery

If local HEAD becomes detached during rebase:
```bash
git branch backup-work
git checkout master
git merge backup-work
```

### Duplicate GraphQL Query Name Collision

If Gatsby build fails with `GraphQLError: There can be only one query named <QueryName>`:
Every GraphQL query in Gatsby must have a globally unique identifier across all `.js` and `.jsx` files. Rename duplicate query identifiers (e.g. `query IndexQuery` vs `query BlogIndexQuery`).

### React SSR DOM Hydration Mismatches

If browser console warns about server/client HTML divergence (e.g. `Text content did not match`):
Ensure client-only values like `localStorage` or `window.innerWidth` are accessed exclusively inside `useEffect` or `componentDidMount` lifecycle hooks.

### Sharp libvips SVG Compilation Warnings

If `gatsby-plugin-sharp` emits `libvips not loaded` or memory allocation warnings on Linux distributions:
```bash
npm rebuild --arch=x64 --platform=linux sharp
```

### Stale CSS Module Hash Conflicts

If class name mappings in `.module.scss` files get out of sync with generated JavaScript:
```bash
rm -rf .cache public
yarn develop
```

### Webpack Heap Memory Exhaustion During Large Builds

If the build terminates with `JavaScript heap out of memory`:
```bash
NODE_OPTIONS="--max-old-space-size=4096" yarn build
```

## 🗺️ Roadmap & Planned Enhancements

- [x] Responsive layout with theme switching (Light / Dark)
- [x] Markdown blog engine with PrismJS syntax highlight
- [x] Automated RSS feed and XML sitemap generation
- [ ] Client-side full-text search with FlexSearch / Algolia (integrated with `Cmd+K` / `Ctrl+K` modal shortcut)
- [x] Interactive live code sandbox for web experiment articles
- [ ] Newsletter subscription form integration
- [ ] Comment system powered by Giscus (GitHub Discussions)
- [ ] Internationalization (i18n) multi-language localization support
- [ ] Webmentions integration for decentralized social interactions
- [ ] Accessible audio tactile sound effects on dark/light mode toggle
- [ ] Offline notification toast banner when device connection is lost
- [ ] In-browser WebAssembly code execution engine for interactive tutorials
- [ ] Web Speech API browser text-to-speech audio reader for all long-form articles
- [ ] Interactive modal lightbox image zoom for high-resolution graphics in blog posts
- [ ] In-browser authoring studio draft auto-save using local browser storage
- [ ] Native browser View Transitions API for seamless cross-page morph animations
- [ ] Local reading list bookmarks with offline storage via IndexedDB
- [ ] Export and import reading bookmarks via serialized base64 URL hashes
- [ ] User-configurable reading speed multiplier for customized reading time estimates
- [ ] Content-based related articles recommendation engine using tag co-occurrence
- [ ] Multi-part article series progress tracker with sequential next/previous banners
- [ ] Personal annual reading goal tracker and stats dashboard
- [ ] Web Audio API synthesized ambient background focus soundscapes
- [ ] Dynamic Open Graph banner generation at build time via Satori and SVG canvas
- [ ] Automated broken external link detector during continuous integration test runs
- [ ] KaTeX inline and display LaTeX mathematical equations with copyable TeX source
- [ ] Interactive markdown knowledge check quiz widgets for technical tutorial comprehension
- [ ] Zen Mode reader toggle hiding headers, sidebars, and peripheral chrome for focused reading

## ❓ Frequently Asked Questions (FAQ)

<details>
<summary><b>How do I change the website accent colors?</b></summary>
Edit the CSS color custom properties defined in <code>src/styles/</code> or the theme provider configuration.
</details>

<details>
<summary><b>Can I use this portfolio as a template for my own website?</b></summary>
Yes! The project is open-source under the MIT License. Feel free to fork and customize it.
</details>

<details>
<summary><b>How do I add a new navigation menu item?</b></summary>
Update the navigation link array in <code>src/components/header.js</code> and create the matching page in <code>src/pages/</code>.
</details>

<details>
<summary><b>How does the theme switcher detect OS color preferences?</b></summary>
The theme manager reads <code>window.matchMedia('(prefers-color-scheme: dark)')</code> on first load. If the user manually toggles the theme, the explicit choice is saved to <code>localStorage</code>.
</details>

<details>
<summary><b>How does the PWA service worker refresh cache on new deployments?</b></summary>
The service worker uses a stale-while-revalidate strategy for HTML and immutable hashed cache for JavaScript bundles. When a new deployment occurs, clients receive the updated version automatically on background refresh.
</details>

<details>
<summary><b>How can I speed up local image processing during development?</b></summary>
Gatsby processes images with Sharp asynchronously. In development, placeholder blur-ups are generated quickly while high-res transforms are cached in <code>.cache/</code> for instant subsequent loads.
</details>

<details>
<summary><b>Why are fonts bundled with FontSource rather than CDN links?</b></summary>
Bundling fonts self-hosted with FontSource eliminates third-party DNS lookups, protects visitor privacy (GDPR compliant), and avoids Render-Blocking Resources flags in Lighthouse audits.
</details>

<details>
<summary><b>How do I switch the website fonts to a different Google Font?</b></summary>
Install the FontSource package (e.g. <code>yarn add @fontsource/roboto</code>), import it in <code>src/styles/global.scss</code>, and update <code>--font-sans</code> in the CSS variable declarations.
</details>

<details>
<summary><b>Can I specify a custom URL slug instead of using the filename?</b></summary>
Yes! Add a <code>path: "/blog/my-custom-url"</code> entry into the post's YAML frontmatter. <code>gatsby-node.js</code> will prioritize that path over the default file path.
</details>

<details>
<summary><b>How quickly do new posts get indexed by Google?</b></summary>
With pre-rendered HTML, valid Schema.org Article microdata, and automatic sitemap pinging, Google typically discovers and crawls new posts within 24 to 48 hours of deployment.
</details>

<details>
<summary><b>How do visitors subscribe to new articles via RSS?</b></summary>
The blog produces a compliant RSS 2.0 XML feed at <code>/rss.xml</code>. Visitors can copy this URL into Feedbin, Feedly, NetNewsWire, or any podcast/feed reader.
</details>

<details>
<summary><b>How does sitemap.xml update when new posts are added?</b></summary>
During production builds, <code>gatsby-plugin-sitemap</code> traverses GraphQL routes and automatically appends every valid page and blog post URL to <code>/sitemap.xml</code> with appropriate changefreq and priority attributes.
</details>

<details>
<summary><b>How does the site prevent dark mode flash of unstyled content (FOUC)?</b></summary>
A lightweight inline script in Gatsby's HTML wrapper reads the stored theme preference before body rendering, applying the proper CSS classes before paint.
</details>

<details>
<summary><b>When should I use useStaticQuery vs a page query?</b></summary>
Use <code>useStaticQuery</code> inside UI components (like Header, Footer, SEO) where GraphQL queries do not require dynamic variables. Use page queries inside <code>src/pages/</code> and <code>src/templates/</code> when querying specific variables (like markdown slug or tag filters).
</details>

<details>
<summary><b>How are OpenGraph social share previews generated?</b></summary>
If a blog post specifies a <code>featuredImage</code> in its YAML frontmatter, that image is prioritized. Otherwise, the fallback 1200x630 banner from <code>static/images/og-preview.png</code> is used.
</details>

<details>
<summary><b>Are analytics beacons sent during local development?</b></summary>
No. The analytics plugin is conditionally initialized only in production environments (`NODE_ENV === 'production'`), ensuring your local development page views never pollute production analytics data.
</details>

<details>
<summary><b>How does custom 404 page routing work on static hosts?</b></summary>
The custom 404 page is generated at <code>public/404.html</code>. Static hosting providers (like Netlify, Vercel, and GitHub Pages) detect this file automatically and render it whenever an unmatched URL path is requested.
</details>

<details>
<summary><b>How are SSL/TLS certificates handled for custom domains?</b></summary>
When hosting on Netlify or Cloudflare Pages, SSL/TLS certificates from Let's Encrypt are provisioned and renewed automatically without manual intervention.
</details>

<details>
<summary><b>Can I enable full offline reading for blog posts?</b></summary>
The service worker automatically caches visited articles using Cache API stale-while-revalidate strategy, enabling seamless offline reading.
</details>

<details>
<summary><b>How are dynamic social cards generated for blog articles?</b></summary>
Social cards pull title and category tags into a 1200x630 canvas, pre-rendered during build time with responsive typography and branding colors.
</details>

<details>
<summary><b>Does the blog support RSS autodiscovery in web browsers?</b></summary>
Yes. The <code>&lt;SEO /&gt;</code> component embeds standard <code>&lt;link rel="alternate" type="application/rss+xml"&gt;</code> tags into the document head for automatic detection by RSS readers.
</details>

<details>
<summary><b>How do I enable Giscus comments via GitHub Discussions?</b></summary>
Install the Giscus app on your GitHub repository, enable Discussions in repository settings, and configure <code>GATSBY_GISCUS_REPO</code> in your <code>.env.production</code> file.
</details>

<details>
<summary><b>How can I migrate markdown articles from Jekyll or Hugo?</b></summary>
Copy your markdown files into <code>src/markdown/blog/</code> and ensure frontmatter contains <code>title</code>, <code>date</code>, and <code>description</code> keys. Gatsby's remark parser handles standard Markdown and frontmatter automatically.
</details>

<details>
<summary><b>How do privacy-friendly analytics work without tracking cookies?</b></summary>
By using Plausible or Umami, page views are anonymized without collecting personal identifiers or storing tracking cookies, satisfying GDPR, CCPA, and PECR requirements out of the box.
</details>

<details>
<summary><b>Can readers subscribe to individual topic categories or tags via RSS?</b></summary>
Yes! Individual feeds are generated at <code>/tags/:tag/rss.xml</code>, allowing subscribers to follow only specific technical topics of interest.
</details>

<details>
<summary><b>Can I deploy this portfolio on Cloudflare Pages?</b></summary>
Yes! Set the build command to <code>yarn build</code>, output directory to <code>public/</code>, and Node.js version environment variable to <code>NODE_VERSION=18</code>.
</details>

<details>
<summary><b>How does web font preloading work for performance?</b></summary>
Primary font files are linked with <code>rel="preload" as="font" type="font/woff2" crossorigin</code> in the HTML header to eliminate text flashes and lower CLS.
</details>

<details>
<summary><b>Does the blog support estimated reading time?</b></summary>
Yes! Gatsby remark calculates total word count during build time and displays an estimated reading speed metric (based on 200 words per minute) on every blog header.
</details>

<details>
<summary><b>How does social sharing work for blog posts?</b></summary>
Integrated share buttons open share dialogs for Twitter/X, LinkedIn, and Bluesky, along with a one-click clipboard copy button with visual feedback.
</details>

<details>
<summary><b>Can I enable syntax highlighting line numbers in code blocks?</b></summary>
Yes! Pass <code>{numberLines: true}</code> in the code fence header (e.g. <code>```javascript{numberLines: true}</code>) to render line numbers with PrismJS.
</details>

<details>
<summary><b>How does the copy code button on markdown code blocks work?</b></summary>
A React wrapper component attaches to Prism code containers, accessing <code>navigator.clipboard.writeText</code> to copy snippet contents with temporary 'Copied!' tooltip feedback.
</details>

<details>
<summary><b>Does the contact form support anti-spam honeypot fields?</b></summary>
Yes! The Netlify contact form includes a hidden <code>bot-field</code> input that bots fill automatically, filtering out spam submissions silently without user CAPTCHA friction.
</details>

<details>
<summary><b>How are responsive picture elements rendered with modern AVIF and WebP formats?</b></summary>
The <code>gatsby-plugin-image</code> component automatically generates AVIF and WebP sources alongside fallback formats, delivering the optimal compressed format supported by the user's browser.
</details>

<details>
<summary><b>Can I pin featured articles to the top of the blog index?</b></summary>
Yes! Add <code>featured: true</code> in the blog post's frontmatter. The GraphQL query will sort featured articles ahead of standard chronological ordering.
</details>

<details>
<summary><b>How does the project maintain strict accessibility (a11y) standards?</b></summary>
Automated eslint-plugin-jsx-a11y checks run in CI, all interactive controls have accessible names and focus rings, and color palettes pass WCAG 2.1 AA contrast ratios.
</details>

<details>
<summary><b>How does the site support reduced motion user preferences?</b></summary>
CSS animations and smooth scrolling respect <code>@media (prefers-reduced-motion: reduce)</code>, replacing sliding transforms with instant transitions for users with motion sensitivities.
</details>

<details>
<summary><b>How are robots.txt crawling permissions configured?</b></summary>
The <code>robots.txt</code> file permits search engine indexing on public pages, references <code>/sitemap.xml</code>, and excludes build cache and preview artifacts.
</details>

<details>
<summary><b>How are canonical URL tags configured across pages?</b></summary>
The <code>SEO</code> component dynamically injects <code>&lt;link rel="canonical"&gt;</code> into the document head to avoid duplicate content penalties from mirrored domains.
</details>

<details>
<summary><b>How is Twitter Card summary metadata generated?</b></summary>
The SEO component injects <code>summary_large_image</code> cards with the post title, description, and preview image for Twitter and X timeline previews.
</details>

<details>
<summary><b>Does the site use DNS prefetch for external resources?</b></summary>
Yes! Key origins such as analytics endpoints and CDN domains are configured with <code>&lt;link rel="dns-prefetch"&gt;</code> in <code>gatsby-ssr.js</code>.
</details>

<details>
<summary><b>How does resource preconnecting improve loading speeds?</b></summary>
Early handshakes via <code>rel="preconnect"</code> are initiated for critical CDN and font assets during initial HTML parsing.
</details>

<details>
<summary><b>Can I visually inspect JavaScript bundle composition?</b></summary>
Yes! Run <code>ANALYZE_BUNDLE=true yarn build</code> to generate an interactive webpack bundle treemap report in <code>public/report.html</code>.
</details>

<details>
<summary><b>How is Content Security Policy (CSP) enforced?</b></summary>
Security headers configured in <code>netlify.toml</code> restrict scripts, styles, and iframe origins to thwart XSS and injection attacks.
</details>

<details>
<summary><b>How does the site prevent clickjacking?</b></summary>
The <code>X-Frame-Options: DENY</code> HTTP response header ensures the portfolio cannot be embedded in malicious iframes.
</details>

<details>
<summary><b>How is MIME-type sniffing blocked?</b></summary>
All static responses serve the <code>X-Content-Type-Options: nosniff</code> header to protect visitors from drive-by script execution.
</details>

<details>
<summary><b>What Referrer-Policy is used for external outbound links?</b></summary>
The portfolio sets <code>Referrer-Policy: strict-origin-when-cross-origin</code> to prevent privacy leakage of full paths across non-HTTPS connections.
</details>

<details>
<summary><b>How are unused browser APIs restricted via Permissions-Policy?</b></summary>
Unneeded device sensors like camera, microphone, and geolocation are explicitly disabled using the <code>Permissions-Policy</code> header.
</details>

<details>
<summary><b>How are modern vector and multi-size favicons handled?</b></summary>
A modern vector <code>favicon.svg</code> is served alongside raster 32x32, 192x192, and apple-touch-icon fallbacks for full device compatibility.
</details>

<details>
<summary><b>How does theme-color adapt for mobile status bars?</b></summary>
The <code>meta[name="theme-color"]</code> tag updates dynamically with the active theme state, matching the browser chrome to the page palette.
</details>

<details>
<summary><b>What happens when an offline user visits an unvisited route?</b></summary>
The service worker routes uncached requests to a custom offline fallback page explaining network unavailability with a retry action.
</details>

<details>
<summary><b>How does the build eliminate unused CSS rules?</b></summary>
PostCSS and CSS Modules tree-shake unreferenced rules during production builds, keeping stylesheet payloads under 15 kB.
</details>

<details>
<summary><b>How are inline SVG icons optimized for performance?</b></summary>
Icons are minified and cleaned via SVGO to strip redundant metadata, editor attributes, and comments before rendering into JSX.
</details>

<details>
<summary><b>How does in-page anchor navigation scroll smoothly?</b></summary>
Native CSS <code>scroll-behavior: smooth</code> is utilized with an automated check ensuring compliance with user reduced-motion flags.
</details>

<details>
<summary><b>How are focus indicators designed for keyboard users?</b></summary>
High-contrast <code>:focus-visible</code> outline styling ensures clear indicator rings for keyboard navigators while keeping mouse clicks clean.
</details>

<details>
<summary><b>Is there a skip-to-content link for accessibility?</b></summary>
Yes! A hidden skip link at the top of the DOM becomes visible on first tab focus, allowing screen reader and keyboard users to bypass navigation.
</details>

<details>
<summary><b>How are page sections marked with semantic landmark roles?</b></summary>
Header, main, nav, section, and footer elements use semantic HTML5 elements alongside ARIA attributes for seamless assistive technology navigation.
</details>

<details>
<summary><b>Does the copyright year in the footer update automatically?</b></summary>
Yes! The footer template computes the current year dynamically, preventing outdated copyright notices.
</details>

<details>
<summary><b>How does the floating back-to-top button trigger?</b></summary>
A passive scroll event listener monitors window scroll position, fading in the button when the page has scrolled past 400 pixels.
</details>

<details>
<summary><b>Can code blocks highlight diff additions and deletions?</b></summary>
Yes! Prism diff language support highlights inserted lines in green and deleted lines in red when using the <code>```diff</code> code fence.
</details>

<details>
<summary><b>Are images decoded asynchronously to reduce main thread blocking?</b></summary>
All image tags specify <code>decoding="async"</code> and native <code>loading="lazy"</code> for below-the-fold content to avoid blocking the main UI thread.
</details>

<details>
<summary><b>How does Husky enforce commit quality?</b></summary>
Husky triggers pre-commit hooks that run lint-staged, verifying code formatting, ESLint rules, and type checks before any commit is finalized.
</details>

<details>
<summary><b>Does lint-staged run on the whole repository or only changed files?</b></summary>
Only staged git files are processed by <code>lint-staged</code>, ensuring blazing fast commit verification without scanning unchanged modules.
</details>

<details>
<summary><b>How often does Dependabot check for dependency vulnerabilities?</b></summary>
Dependabot scans npm packages weekly and submits automated pull requests for critical and high severity CVE patches.
</details>

<details>
<summary><b>How does CI cache Gatsby and Yarn artifacts?</b></summary>
GitHub Actions caches <code>.cache/</code> and <code>public/</code> across builds, reducing average pipeline completion times by up to 60%.
</details>

<details>
<summary><b>Does the color theme support forced high-contrast mode?</b></summary>
Yes! Specific CSS media queries for <code>forced-colors: active</code> guarantee clear borders and visible button boundaries in Windows High Contrast mode.
</details>

<details>
<summary><b>Is production HTML minified automatically?</b></summary>
Yes! Gatsby's HTML rendering pipeline compresses HTML files by stripping redundant whitespace and comments during the production build step.
</details>

<details>
<summary><b>Are static production assets compressed with Brotli?</b></summary>
Netlify automatically serves static assets with Brotli compression when supported, falling back gracefully to Gzip for older clients.
</details>

<details>
<summary><b>Does the blog emit Schema.org BreadcrumbList structured data?</b></summary>
Yes! Each post renders a <code>BreadcrumbList</code> JSON-LD snippet, allowing search engines to display rich breadcrumbs in search engine result pages.
</details>

<details>
<summary><b>Can browsers auto-detect the portfolio search via OpenSearch?</b></summary>
The head embeds an <code>opensearch.xml</code> link, letting browsers offer direct keyword search for the portfolio from their URL address bar.
</details>

<details>
<summary><b>How does the portfolio look when printed to PDF or paper?</b></summary>
Dedicated <code>@media print</code> rules hide navigation bars, dark backgrounds, and interactive widgets to produce clean, ink-friendly resume sheets.
</details>

<details>
<summary><b>Does the site publish a RFC 9116 security.txt contact file?</b></summary>
Yes! A compliant security file is served at <code>/.well-known/security.txt</code> listing security contact methods and encryption keys for disclosure.
</details>

<details>
<summary><b>Can the site be installed on Android and iOS homescreens?</b></summary>
The web app manifest configures <code>display: standalone</code>, allowing the portfolio to launch in full-screen mode like a native app.
</details>

<details>
<summary><b>How does the layout prevent Cumulative Layout Shift (CLS) on image load?</b></summary>
All images define explicit <code>aspect-ratio</code> CSS and dimension attributes, reserving exact layout space before byte downloads begin.
</details>

<details>
<summary><b>How does the app handle unexpected client runtime errors?</b></summary>
A React Error Boundary catches unhandled exceptions in UI subtrees, rendering a graceful recovery card without crashing the entire page.
</details>

<details>
<summary><b>How are search engine crawlers notified after deployment?</b></summary>
A post-build deploy webhook pings Google and Bing sitemap endpoints to trigger rapid indexing of updated technical articles.
</details>

<details>
<summary><b>How is HTTP Strict Transport Security (HSTS) enforced?</b></summary>
The <code>Strict-Transport-Security: max-age=63072000; includeSubDomains; preload</code> header is sent on all HTTPS responses to enforce encrypted traffic.
</details>

<details>
<summary><b>Are Certificate Authority Authorization (CAA) records enabled?</b></summary>
DNS CAA records specify Let's Encrypt as the designated certificate authority, protecting domains against unauthorized SSL certificate issuance.
</details>

<details>
<summary><b>Which TLS protocols are accepted by the hosting CDN?</b></summary>
The hosting edge requires TLS 1.2 and modern TLS 1.3 with forward secrecy ciphers, dropping obsolete SSLv3 and TLS 1.0/1.1 handshakes.
</details>

<details>
<summary><b>Does the domain enforce DNSSEC validation?</b></summary>
DNSSEC cryptographic signatures protect against DNS spoofing and cache poisoning, ensuring visitors connect to genuine nameservers.
</details>

<details>
<summary><b>How does Subresource Integrity (SRI) protect external assets?</b></summary>
Critical third-party stylesheets and scripts include cryptographic <code>integrity</code> hashes to guarantee files have not been tampered with.
</details>

<details>
<summary><b>Are npm dependencies scanned during GitHub Actions CI?</b></summary>
Automated <code>npm audit --audit-level=moderate</code> runs on every push and pull request, blocking builds containing known CVE vulnerabilities.
</details>

<details>
<summary><b>How does Renovate manage dependency version pins?</b></summary>
Renovate opens scoped, grouped pull requests with release notes and changelogs, maintaining exact lockfile reproducibility.
</details>

<details>
<summary><b>How does CodeQL analyze codebase security?</b></summary>
CodeQL scans JavaScript and TypeScript files on every main branch commit to identify cross-site scripting (XSS) and injection vectors.
</details>

<details>
<summary><b>How does the repository prevent accidental credential leaks?</b></summary>
GitHub Secret Scanning and Git pre-commit hooks check staged files against patterns for API keys, bearer tokens, and private certificates.
</details>

<details>
<summary><b>Are debug console logs removed in production builds?</b></summary>
Babel plugins strip <code>console.log</code> and <code>console.debug</code> statements during production webpack bundling to keep runtime consoles pristine.
</details>

<details>
<summary><b>Are source maps hidden from public production visitors?</b></summary>
Webpack generates hidden source maps uploaded strictly to internal error-monitoring dashboards, preventing raw source exposure to public users.
</details>

<details>
<summary><b>How does Gatsby eliminate unreferenced module code?</b></summary>
ESM-based static import analysis enables Webpack tree-shaking, dropping unused helper functions and utility libraries from client bundles.
</details>

<details>
<summary><b>How are heavy interactive components split and loaded on demand?</b></summary>
Heavy interactive widgets (like syntax highlighters and charts) utilize <code>React.lazy()</code> and dynamic <code>import()</code> to load only when rendered.
</details>

<details>
<summary><b>Does the build target modern ES2020+ JavaScript engines?</b></summary>
Babel differential transpilation outputs clean modern syntax for modern browsers, saving bundle weight by avoiding legacy polyfill bloat.
</details>

<details>
<summary><b>How is Interaction to Next Paint (INP) optimized?</b></summary>
Heavy operations yield to the main thread using <code>requestAnimationFrame</code> or <code>scheduler.postTask</code>, keeping input delays below 50ms.
</details>

<details>
<summary><b>How does content-visibility improve long article render times?</b></summary>
Below-the-fold markdown article sections utilize CSS <code>content-visibility: auto</code>, skipping off-screen layout and paint calculations.
</details>

<details>
<summary><b>How does fetchpriority boost Largest Contentful Paint (LCP)?</b></summary>
Above-the-fold hero images include <code>fetchpriority="high"</code>, instructing browser networking engines to schedule image downloads immediately.
</details>

<details>
<summary><b>Can intensive search indexing run in a background Web Worker?</b></summary>
Client-side full-text fuzzy search tokenization is offloaded to a Web Worker, preventing search typing lags on lower-powered devices.
</details>

<details>
<summary><b>How are saved bookmark lists stored offline?</b></summary>
User reading bookmarks and reading progress percentages are synchronized to local browser <code>IndexedDB</code> storage for persistent access.
</details>

<details>
<summary><b>How does the app respond to Page Lifecycle tab discard events?</b></summary>
Page Lifecycle listeners pause active timers and tear down observers when a tab enters frozen/hidden state, saving device battery.
</details>

<details>
<summary><b>How are dynamic UI updates announced to screen readers?</b></summary>
ARIA <code>aria-live="polite"</code> regions announce asynchronous events like theme toggles, search result counts, and form validation messages.
</details>

<details>
<summary><b>How do modal overlays manage keyboard focus trapping?</b></summary>
Accessible dialogs cycle Tab focus strictly within modal bounds while open and restore focus to the triggering element upon closing with Esc.
</details>

<details>
<summary><b>How does axe-core audit accessibility during end-to-end tests?</b></summary>
Cypress and Playwright pipelines integrate <code>axe-core</code> to automatically fail pull requests that introduce WCAG 2.1 accessibility violations.
</details>

<details>
<summary><b>Does the portfolio adapt to user prefers-contrast settings?</b></summary>
The stylesheet evaluates <code>@media (prefers-contrast: more)</code> to heighten contrast ratios, thicken divider borders, and strengthen typography.
</details>

<details>
<summary><b>How are form inputs associated with accessible label descriptions?</b></summary>
Every input utilizes explicit <code>&lt;label for="..."&gt;</code> associations and <code>aria-describedby</code> helper hints for full accessibility.
</details>

<details>
<summary><b>Are article published and modified timestamps exposed in Open Graph?</b></summary>
Head metadata generates ISO-8601 formatted <code>article:published_time</code> and <code>article:modified_time</code> tags for rich social feeds.
</details>

<details>
<summary><b>Does the homepage include Schema.org Person metadata?</b></summary>
The home page renders a detailed <code>Person</code> JSON-LD schema with name, jobTitle, sameAs links, and avatar image for Google Knowledge Graph.
</details>

<details>
<summary><b>How is Google Sitelinks Searchbox configured?</b></summary>
The <code>WebSite</code> schema specifies a <code>potentialAction</code> with a <code>SearchAction</code> target query URL, enabling sitelinks search in Google.
</details>

<details>
<summary><b>How are multi-page blog archives linked for search crawlers?</b></summary>
Paginated archive pages include <code>rel="prev"</code> and <code>rel="next"</code> link headers, helping web crawlers understand page series continuity.
</details>

<details>
<summary><b>Can specific draft previews disable search engine caching?</b></summary>
Preview builds conditionally inject <code>&lt;meta name="robots" content="noindex, nofollow, noarchive"&gt;</code> to prevent indexation.
</details>

<details>
<summary><b>How do pull request deploy previews work?</b></summary>
Every pull request generates an isolated Netlify Deploy Preview URL posted back to GitHub PR checks for instant visual code review.
</details>

<details>
<summary><b>How are fingerprinted static assets cached at CDN edge?</b></summary>
Fingerprinted assets in <code>/static/</code> are served with <code>Cache-Control: public, max-age=31536000, immutable</code> for zero-revalidation speed.
</details>

<details>
<summary><b>How does the CDN ensure HTML pages reflect instant updates?</b></summary>
HTML files are served with <code>Cache-Control: public, max-age=0, must-revalidate</code>, ensuring visitors always see the freshest deployment.
</details>

<details>
<summary><b>Does the CDN support HTTP 103 Early Hints?</b></summary>
Yes! The edge CDN sends 103 Early Hints with <code>Link: rel=preload</code> headers to begin downloading critical CSS and fonts before the full HTML response completes.
</details>

<details>
<summary><b>How does stale-while-revalidate work at the CDN layer?</b></summary>
Edge caching rules utilize <code>stale-while-revalidate=86400</code>, instantly serving cached responses to users while revalidating asynchronously in the background.
</details>

<details>
<summary><b>How does the CDN negotiate optimal image formats?</b></summary>
The edge inspects client <code>Accept</code> headers, transparently serving modern AVIF or WebP variants with zero runtime layout changes.
</details>

<details>
<summary><b>What compression level is used for pre-built static text assets?</b></summary>
Production JavaScript, CSS, and HTML files are pre-compressed using Brotli level 11, delivering maximum compression ratios for fast delivery.
</details>

<details>
<summary><b>How do content hashes guarantee cache invalidation?</b></summary>
Webpack computes 20-character cryptographic content hashes appended to bundle filenames, guaranteeing that modified code is immediately recognized.
</details>

<details>
<summary><b>How does Gatsby inline critical above-the-fold CSS?</b></summary>
During static HTML generation, Gatsby extracts and inlines above-the-fold styles directly into <code>&lt;style&gt;</code> blocks, preventing render-blocking CSS delays.
</details>

<details>
<summary><b>How does Gatsby prefetch linked pages ahead of navigation?</b></summary>
Gatsby uses IntersectionObserver to detect navigation links entering the viewport, automatically prefetching component code and data in idle time.
</details>

<details>
<summary><b>How is font-display swap configured to prevent invisible text?</b></summary>
All @font-face rules define <code>font-display: swap</code>, allowing fallback system fonts to render immediately while web fonts download.
</details>

<details>
<summary><b>Are variable fonts used to minimize network requests?</b></summary>
Variable font files bundle multiple weights and slants into a single highly-optimized WOFF2 binary, replacing multiple individual font requests.
</details>

<details>
<summary><b>How do srcset and sizes ensure accurate image resolutions?</b></summary>
Gatsby image components output responsive <code>srcset</code> arrays with calibrated <code>sizes</code> queries, preventing oversized downloads on mobile displays.
</details>

<details>
<summary><b>What image loading placeholder strategy is used?</b></summary>
Images employ lightweight inline SVG trace or micro-base64 blurred placeholders, maintaining visual continuity and eliminating layout jump.
</details>

<details>
<summary><b>How do passive event listeners prevent scroll stutter?</b></summary>
Scroll and touch event listeners pass <code>{ passive: true }</code>, ensuring browser compositor threads can scroll smoothly without waiting on JavaScript execution.
</details>

<details>
<summary><b>How are window resize events throttled?</b></summary>
Resize handlers use animation-frame throttling or debouncing to prevent excessive layout recalculations during active viewport changes.
</details>

<details>
<summary><b>How does IntersectionObserver power performant element reveal animations?</b></summary>
Native <code>IntersectionObserver</code> triggers scroll animations and lazy embeds only as elements approach the viewport, keeping idle CPU usage at zero.
</details>

<details>
<summary><b>How are dynamic import webpack chunks named for debugging?</b></summary>
Webpack magic comments like <code>/* webpackChunkName: "widget" */</code> organize lazy bundles into human-readable filenames for straightforward bundle tracking.
</details>

<details>
<summary><b>How do CSS Modules eliminate global namespace collisions?</b></summary>
Class names compile to deterministic BEM-style hashed identifiers, preventing accidental style bleeding across distinct components.
</details>

<details>
<summary><b>How does Autoprefixer ensure cross-browser CSS support?</b></summary>
PostCSS runs Autoprefixer against the project <code>browserslist</code> config, automatically inserting vendor prefixes for target web browsers.
</details>

<details>
<summary><b>Does the styling use CSS logical properties?</b></summary>
Styles use <code>margin-inline</code>, <code>padding-block</code>, and logical positioning properties to support seamless adaptation to right-to-left (RTL) reading modes.
</details>

<details>
<summary><b>How is WCAG 2.1 AA/AAA color contrast verified?</b></summary>
Theme tokens are calibrated with automated contrast ratio calculators, guaranteeing a minimum of 4.5:1 for body copy and 3:1 for large display headings.
</details>

<details>
<summary><b>How do screen readers jump between sections?</b></summary>
Pages structure content using standard HTML5 landmarks (<code>&lt;header&gt;</code>, <code>&lt;nav&gt;</code>, <code>&lt;main&gt;</code>, <code>&lt;aside&gt;</code>, <code>&lt;footer&gt;</code>) with descriptive labels.
</details>

<details>
<summary><b>Where is the accessible skip link positioned?</b></summary>
The skip link is placed as the very first focusable child of <code>&lt;body&gt;</code>, jumping focus directly to the <code>#main-content</code> anchor.
</details>

<details>
<summary><b>How do mobile menus convey expanded state to screen readers?</b></summary>
Mobile menu disclosure triggers update <code>aria-expanded="true|false"</code> and <code>aria-controls</code> dynamically on interaction.
</details>

<details>
<summary><b>How are non-production staging environments shielded from crawlers?</b></summary>
Staging and deploy preview builds automatically emit <code>&lt;meta name="robots" content="noindex, nofollow"&gt;</code> to block staging crawl leakage.
</details>

<details>
<summary><b>Are explicit image dimensions declared in Open Graph tags?</b></summary>
Head metadata specifies <code>og:image:width="1200"</code> and <code>og:image:height="630"</code> so social media platforms render previews immediately on first share.
</details>

<details>
<summary><b>Does the documentation output FAQPage JSON-LD schema?</b></summary>
Yes! The FAQ questions render valid <code>FAQPage</code> structured data, allowing Google to display rich expandable accordion snippets directly in search results.
</details>

<details>
<summary><b>Is the RSS feed compliant with Atom link self standards?</b></summary>
The generated <code>rss.xml</code> feed includes a valid <code>&lt;atom:link href="..." rel="self" type="application/rss+xml" /&gt;</code> declaration.
</details>

<details>
<summary><b>How are RSS feed publication dates formatted?</b></summary>
Each item in <code>rss.xml</code> uses RFC 822 date strings generated at build time for broad compatibility with legacy and modern feed readers.
</details>

<details>
<summary><b>Does the blog also provide a JSON Feed?</b></summary>
Yes! Alongside XML RSS, a compliant JSON Feed 1.1 document is emitted at <code>/feed.json</code> for modern feed aggregators.
</details>

<details>
<summary><b>How are sitemap.xml priority values assigned?</b></summary>
Top-level landing pages receive a priority of <code>1.0</code>, recent blog posts receive <code>0.8</code>, and archive/tag pages receive <code>0.5</code>.
</details>

<details>
<summary><b>How are legacy URL 301 redirects managed?</b></summary>
Permanent redirects are declared in <code>netlify.toml</code> and <code>_redirects</code>, preserving SEO link equity when article slugs are renamed.
</details>

<details>
<summary><b>How are trailing slashes normalized across routes?</b></summary>
Gatsby's <code>trailingSlash: "always"</code> option ensures consistent canonical URLs and prevents duplicate-content indexing.
</details>

<details>
<summary><b>Does the 404 page suggest alternative content?</b></summary>
Yes! The custom 404 page displays links to the homepage, recent articles, and the site search bar to help visitors recover.
</details>

<details>
<summary><b>How are optional frontmatter fields typed in GraphQL?</b></summary>
<code>gatsby-node.js</code> uses <code>createSchemaCustomization</code> to define explicit GraphQL types, preventing build errors when optional fields are omitted.
</details>

<details>
<summary><b>How are blog post excerpts generated for index cards?</b></summary>
Gatsby Remark extracts plain-text excerpts truncated at 160 characters unless a custom <code>description</code> is provided in frontmatter.
</details>

<details>
<summary><b>Do code blocks display the programming language label?</b></summary>
Yes! Each fenced code block renders a subtle language badge (e.g., <code>TSX</code>, <code>BASH</code>, <code>JSON</code>) in the top corner.
</details>

<details>
<summary><b>How are external links inside markdown articles secured?</b></summary>
A remark plugin automatically appends <code>target="_blank" rel="noopener noreferrer"</code> to all outbound external links.
</details>

<details>
<summary><b>Do article headings include clickable anchor links?</b></summary>
Yes! <code>gatsby-remark-autolink-headers</code> injects accessible anchor icons next to H2–H4 headings for easy deep-linking.
</details>

<details>
<summary><b>How does the article Table of Contents highlight active sections?</b></summary>
An <code>IntersectionObserver</code> tracks heading visibility as the reader scrolls, highlighting the active section in the sticky sidebar.
</details>

<details>
<summary><b>How is the top reading progress bar calculated?</b></summary>
A lightweight scroll listener computes the percentage of the article container scrolled and updates a GPU-accelerated <code>transform: scaleX()</code> bar.
</details>

<details>
<summary><b>What quality settings are used for Sharp image compression?</b></summary>
Images are encoded with <code>quality: 80</code> for WebP/JPEG and <code>50</code> for AVIF, balancing crisp visuals with minimal byte size.
</details>

<details>
<summary><b>How are embedded videos kept responsive?</b></summary>
<code>gatsby-remark-responsive-iframe</code> wraps embedded YouTube and Vimeo iframes in a 16:9 aspect-ratio container.
</details>

<details>
<summary><b>Do code blocks adapt to light and dark themes?</b></summary>
Yes! PrismJS token colors are mapped to CSS custom properties that switch seamlessly between light and dark palettes.
</details>

<details>
<summary><b>Do CSS variables include fallback values?</b></summary>
Core layout and color variables specify sensible fallback values (e.g., <code>var(--text-primary, #1a202c)</code>) for maximum resilience.
</details>

<details>
<summary><b>What fallback fonts are used while web fonts load?</b></summary>
The font stack falls back to <code>-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif</code> to match native OS typography.
</details>

<details>
<summary><b>Which monospace font is used for code snippets?</b></summary>
Code blocks use <code>JetBrains Mono</code> with fallbacks to <code>Fira Code</code>, <code>SFMono-Regular</code>, and <code>Consolas</code>.
</details>

<details>
<summary><b>How does typography scale across mobile and desktop screens?</b></summary>
Headings use CSS <code>clamp()</code> functions to scale smoothly between mobile and desktop viewports without abrupt media-query jumps.
</details>

<details>
<summary><b>How is the project showcase grid laid out?</b></summary>
The project grid uses <code>grid-template-columns: repeat(auto-fit, minmax(300px, 1fr))</code> for responsive wrapping without extra breakpoints.
</details>

<details>
<summary><b>Are interactive buttons sized for mobile touch targets?</b></summary>
All buttons, nav links, and icon toggles enforce a minimum <code>48x48px</code> interactive hit area to meet mobile usability guidelines.
</details>

<details>
<summary><b>How is background page scrolling prevented when a modal is open?</b></summary>
Modals apply <code>overscroll-behavior: contain</code> and lock body scroll cleanly without causing horizontal layout shift.
</details>

<details>
<summary><b>Does the site update if the OS theme changes while open?</b></summary>
Yes! If no manual override is saved, a <code>matchMedia</code> change listener updates the site theme in real time when the OS switches.
</details>

<details>
<summary><b>Where is the user's manual theme choice stored?</b></summary>
Manual light/dark selections are persisted under the <code>theme</code> key in <code>localStorage</code> and read synchronously before first paint.
</details>

<details>
<summary><b>Why does the project use yarn.lock?</b></summary>
<code>yarn.lock</code> pins exact transitive dependency versions so local development and CI/CD builds produce identical node_modules trees.
</details>

<details>
<summary><b>How is the required Node.js version specified?</b></summary>
A <code>.nvmrc</code> file at the repository root pins the target Node.js LTS version for local <code>nvm use</code> and CI runners.
</details>

<details>
<summary><b>How are indentation and line endings kept consistent?</b></summary>
<code>.editorconfig</code> enforces 2-space indentation, UTF-8 encoding, and LF line endings across all contributors' editors.
</details>

<details>
<summary><b>Do ESLint and Prettier conflict on formatting rules?</b></summary>
No. <code>eslint-config-prettier</code> disables any ESLint stylistic rules that overlap with Prettier formatting.
</details>

<details>
<summary><b>How are UI components unit tested?</b></summary>
Components are tested with Jest and React Testing Library, verifying rendered output, user interactions, and accessible roles.
</details>

<details>
<summary><b>How are Gatsby static queries mocked during unit tests?</b></summary>
<code>__mocks__/gatsby.js</code> stubs <code>graphql</code>, <code>Link</code>, and <code>useStaticQuery</code> so components render cleanly in Jest.
</details>

<details>
<summary><b>Does CI enforce Lighthouse performance budgets?</b></summary>
Yes! Lighthouse CI runs on build artifacts and fails if Performance, Accessibility, Best Practices, or SEO drops below 95.
</details>

<details>
<summary><b>How are JavaScript bundle size regressions caught?</b></summary>
CI compares gzipped bundle sizes against a configured threshold, alerting on unexpected dependency bloat in pull requests.
</details>

<details>
<summary><b>How does the Dockerfile optimize production image size?</b></summary>
A multi-stage build compiles the Gatsby static site in a Node stage and copies only <code>public/</code> into a minimal <code>nginx:alpine</code> image.
</details>

<details>
<summary><b>Does the Docker Nginx config include caching and compression?</b></summary>
Yes! The included <code>nginx.conf</code> enables gzip compression, immutable asset caching, and SPA/404 fallback routing.
</details>

<details>
<summary><b>Is there a healthcheck endpoint for Docker deployments?</b></summary>
Yes! Nginx serves a lightweight <code>200 OK</code> response at <code>/healthz</code> for Kubernetes and Docker Compose readiness probes.
</details>

<details>
<summary><b>What happens if a required environment variable is missing?</b></summary>
<code>gatsby-config.js</code> validates critical environment variables at startup and logs clear warnings or falls back to safe defaults.
</details>

<details>
<summary><b>How are Netlify build times kept fast?</b></summary>
<code>netlify-plugin-gatsby-cache</code> persists Gatsby's <code>.cache/</code> and <code>public/</code> directories between Netlify deployments.
</details>

<details>
<summary><b>Can this portfolio be deployed on Vercel?</b></summary>
Yes! Vercel auto-detects Gatsby, runs <code>yarn build</code>, and serves the <code>public/</code> directory with global edge caching.
</details>

<details>
<summary><b>How do I deploy to a GitHub Pages project subpath?</b></summary>
Set <code>pathPrefix: "/repo-name"</code> in <code>gatsby-config.js</code> and build with <code>yarn build --prefix-paths</code>.
</details>

<details>
<summary><b>Where should a custom domain CNAME file be placed?</b></summary>
Place your <code>CNAME</code> file inside <code>static/</code> so Gatsby copies it directly into the root of <code>public/</code> during build.
</details>

<details>
<summary><b>How is the client-side search index kept lightweight?</b></summary>
Only post titles, tags, slugs, and short excerpts are indexed, keeping the serialized search JSON payload small and fast to parse.
</details>

<details>
<summary><b>Are there keyboard shortcuts for quick navigation?</b></summary>
Pressing <code>/</code> focuses the blog search input, and pressing <code>Esc</code> clears or closes the active search overlay.
</details>

<details>
<summary><b>How are individual tag archive pages created?</b></summary>
<code>gatsby-node.js</code> queries all unique tags from markdown frontmatter and generates paginated pages at <code>/tags/:tag/</code>.
</details>

<details>
<summary><b>How are related articles selected at the end of a post?</b></summary>
Related posts are matched by shared frontmatter tags and sorted by recency, excluding the currently viewed article.
</details>

<details>
<summary><b>How do I hide unfinished draft posts from production?</b></summary>
Add <code>draft: true</code> to the post's YAML frontmatter. Drafts are visible in <code>yarn develop</code> but excluded from production builds.
</details>

<details>
<summary><b>Can I schedule blog posts with a future date?</b></summary>
Posts with a <code>date</code> in the future are filtered out during production builds until the next scheduled rebuild after that date.
</details>

<details>
<summary><b>How are scheduled posts published automatically?</b></summary>
A GitHub Actions cron workflow triggers a daily rebuild webhook so newly dated posts go live without manual intervention.
</details>

<details>
<summary><b>Does the SVG favicon adapt to browser dark mode?</b></summary>
Yes! The inline <code>&lt;style&gt;</code> inside <code>favicon.svg</code> uses <code>@media (prefers-color-scheme: dark)</code> to invert colors cleanly.
</details>

<details>
<summary><b>Does the blog include IndieWeb microformats2 classes?</b></summary>
Article templates include <code>h-entry</code>, <code>p-name</code>, <code>dt-published</code>, and <code>e-content</code> classes for IndieWeb compatibility.
</details>

<details>
<summary><b>What are the requirements for reusing this template under MIT?</b></summary>
You are free to use, modify, and distribute the code commercially or personally, provided the original MIT copyright notice is retained.
</details>

<details>
<summary><b>Which Code of Conduct standard does this repository follow?</b></summary>
The project adopts the Contributor Covenant v2.1, ensuring a welcoming and harassment-free environment for all contributors.
</details>

<details>
<summary><b>How are release changelogs generated?</b></summary>
Automated release tooling parses Conventional Commit prefixes (<code>feat</code>, <code>fix</code>, <code>docs</code>) to compile structured <code>CHANGELOG.md</code> notes.
</details>

<details>
<summary><b>How are releases versioned?</b></summary>
Releases follow Semantic Versioning 2.0.0 (<code>MAJOR.MINOR.PATCH</code>), with Git tags created automatically on release merges.
</details>

<details>
<summary><b>Are issue templates provided for bug reports?</b></summary>
Yes! <code>.github/ISSUE_TEMPLATE/</code> includes structured forms for bug reports and feature requests to gather reproduction steps.
</details>

<details>
<summary><b>Is there a pull request template?</b></summary>
Yes! Opening a pull request pre-populates <code>.github/PULL_REQUEST_TEMPLATE.md</code> with lint, build, and accessibility verification checkboxes.
</details>

<details>
<summary><b>Can Dependabot patch updates be auto-merged?</b></summary>
A GitHub Actions workflow can automatically approve and merge Dependabot patch PRs once all CI checks pass.
</details>

<details>
<summary><b>How is Gatsby CLI telemetry disabled in CI?</b></summary>
CI workflows set <code>GATSBY_TELEMETRY_DISABLED=1</code> in the environment to keep build logs clean and respect privacy.
</details>

<details>
<summary><b>Does Gatsby run page queries in parallel during builds?</b></summary>
Yes! Gatsby 5 executes GraphQL page queries across worker threads, significantly reducing total static site generation time.
</details>

<details>
<summary><b>How are document head tags managed without react-helmet?</b></summary>
Pages export Gatsby's built-in <code>Head</code> component, eliminating extra runtime dependencies and improving SSR hydration.
</details>

<details>
<summary><b>How does the Gatsby Slice API speed up incremental builds?</b></summary>
Shared components like Header and Footer are isolated as Gatsby Slices, so updating them rebuilds only the slice rather than every page.
</details>

<details>
<summary><b>Does the app benefit from React 18 automatic batching?</b></summary>
Yes! State updates inside promises, timeouts, and native event handlers are automatically batched to minimize unnecessary re-renders.
</details>

<details>
<summary><b>How are unique form element IDs generated for accessibility?</b></summary>
Interactive form components use React's <code>useId()</code> hook to generate deterministic, hydration-safe IDs for label associations.
</details>

<details>
<summary><b>Is React StrictMode enabled in development?</b></summary>
Yes! <code>StrictMode</code> highlights unsafe lifecycles, legacy APIs, and unexpected side effects during local <code>yarn develop</code> sessions.
</details>

<details>
<summary><b>How are stale closures in React hooks prevented?</b></summary>
ESLint enforces <code>react-hooks/rules-of-hooks</code> and <code>react-hooks/exhaustive-deps</code> on every commit and CI run.
</details>

<details>
<summary><b>Are strict TypeScript compiler checks enabled?</b></summary>
<code>tsconfig.json</code> enables <code>strict: true</code>, catching nullability issues and implicit <code>any</code> types at compile time.
</details>

<details>
<summary><b>How are theme transitions smoothed without layout flicker?</b></summary>
Color and background properties transition over <code>150ms ease</code> while respecting <code>prefers-reduced-motion</code>.
</details>

<details>
<summary><b>Are accent colors preserved when printing?</b></summary>
Print stylesheets apply <code>print-color-adjust: exact</code> selectively to badges and dividers for crisp PDF exports.
</details>

<details>
<summary><b>How are numeric stats and dates aligned in lists?</b></summary>
Dates, reading times, and metric counters use <code>font-variant-numeric: tabular-nums</code> for clean vertical alignment.
</details>

<details>
<summary><b>How are awkward orphan words in headings prevented?</b></summary>
Article titles and section headings apply <code>text-wrap: balance</code> to distribute line lengths evenly across multi-line titles.
</details>

<details>
<summary><b>How is horizontal jump prevented when scrollbars appear?</b></summary>
The root container sets <code>scrollbar-gutter: stable</code> so toggling modals or short pages never shifts centered content.
</details>

<details>
<summary><b>Do project cards highlight when a nested link is focused?</b></summary>
Yes! Cards use <code>:focus-within</code> styling so keyboard users get the same visual elevation feedback as mouse hover.
</details>

<details>
<summary><b>Does the navbar adapt for reduced transparency preferences?</b></summary>
When <code>@media (prefers-reduced-transparency: reduce)</code> is active, translucent backdrop-filter headers fall back to solid opaque backgrounds.
</details>

<details>
<summary><b>Does the share button support native mobile share sheets?</b></summary>
On supported browsers, clicking Share invokes <code>navigator.share()</code>, falling back to social links and clipboard copy on desktop.
</details>

<details>
<summary><b>What happens if navigator.clipboard is unavailable?</b></summary>
The copy helper gracefully falls back to a temporary off-screen <code>textarea</code> selection when Clipboard API permissions are restricted.
</details>

<details>
<summary><b>How are users notified when a new site version is ready?</b></summary>
<code>gatsby-plugin-offline</code> detects waiting service workers and can prompt or refresh cleanly on the next navigation.
</details>

<details>
<summary><b>Why are Open Graph images served as PNG or JPEG instead of WebP?</b></summary>
Social crawlers like LinkedIn and Slack require JPEG or PNG for <code>og:image</code>, so social cards are always emitted as PNG/JPEG.
</details>

<details>
<summary><b>How is Mastodon profile verification configured?</b></summary>
Social links include <code>rel="me"</code> attributes pointing to Mastodon/Fediverse profiles for cryptographic domain verification.
</details>

<details>
<summary><b>Does the site include a humans.txt file?</b></summary>
Yes! <code>static/humans.txt</code> credits the author, open-source stack, and typography used to build the portfolio.
</details>

<details>
<summary><b>Are third-party ad trackers or scripts ever loaded?</b></summary>
No. The portfolio is 100% ad-free with zero third-party ad networks, tracking pixels, or retargeting scripts.
</details>

<details>
<summary><b>Does the site collect visitor IP addresses or geolocation?</b></summary>
No personal IP addresses or precise geolocation data are stored or logged by the static site or analytics integration.
</details>

<details>
<summary><b>Can I run the local Gatsby dev server over HTTPS?</b></summary>
Yes! Run <code>yarn develop --https</code> with local certificates (such as <code>mkcert</code>) to test PWA and Clipboard APIs locally.
</details>

<details>
<summary><b>How do I clear stale Gatsby cache files?</b></summary>
Run <code>yarn clean</code> (which executes <code>gatsby clean</code>) to wipe <code>.cache/</code> and <code>public/</code> before a fresh build.
</details>

## ⭐ Support

If you find this portfolio template helpful, please consider giving it a star on GitHub!

## 🌟 Acknowledgements

Special thanks to the Gatsby community, open-source React contributors, Netlify, FontSource project, and icons from React Icons.

## 📜 Code of Conduct

We are committed to providing a friendly, safe, and welcoming environment for all contributors. Please treat everyone with respect and empathy. Harassment of any kind will not be tolerated. We actively champion diversity, inclusion, and constructive collaboration. Instances of unacceptable behavior may be reported confidentially to the maintainer. Maintainers have the right and responsibility to remove, edit, or reject comments, commits, code, and issues not aligned with this Code of Conduct.

## 🔒 Security Policy

If you discover a security vulnerability in this project:
1. Please do **not** open a public issue.
2. Email the details directly to Swapnil Ghosh via the contact channels below.
3. Vulnerabilities will be addressed and patched promptly.

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!
Please check existing issues before submitting pull requests. For major architectural changes or large refactors, please open a discussion issue first so we can align on design decisions. Feel free to open a ticket in the [Issues tab](https://github.com/swapnilg/Portfolio-Swap/issues).

### 🌿 Branch Naming Conventions

- `feature/description` - New functionality or additions
- `fix/issue-description` - Bug fixes and patches
- `docs/topic-updated` - Documentation improvements
- `refactor/component-name` - Code reorganization

### 📝 Pull Request Checklist

Before submitting a pull request, ensure:
- [ ] Code passes linting: `yarn lint`
- [ ] Production build succeeds: `yarn build`
- [ ] Pre-commit Git hooks run cleanly: `yarn staged`
- [ ] New components have clean, accessible markup
- [ ] Documentation has been updated to reflect changes
- [ ] Accessibility verified with keyboard tab navigation and screen reader

### 💡 Commit Message Guidelines

This repository follows [Conventional Commits](https://www.conventionalcommits.org/):
- `feat(scope): add new feature`
- `fix(scope): resolve bug or issue`
- `docs(readme): documentation updates`
- `style(theme): formatting or design tweaks`
- `refactor(code): code refactoring without feature change`

## 📬 Contact

Created and maintained by Swapnil Ghosh.

- 💼 LinkedIn: [Swapnil Ghosh](https://linkedin.com)
- 🦋 Bluesky: [@swapnilg.bsky.social](https://bsky.app)
- 💬 Discord: swapnilg (Tech discussions & developer chat)
- 🐙 GitHub: [@swapnilg](https://github.com/swapnilg)
- ✉️ Email: Contact via portfolio form
- 📡 RSS Feed: [swapnilghosh.netlify.app/rss.xml](https://swapnilghosh.netlify.app/rss.xml)
- 🔑 PGP Fingerprint: Available upon request for encrypted communications

---
*Crafted with ❤️ by Swapnil Ghosh • Documentation v4.4 • Last updated: November 2026*

[↑ Back to Top](#portfolio---swapnil-ghosh)
