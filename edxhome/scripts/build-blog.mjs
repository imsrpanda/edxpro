import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { marked } from 'marked';

const ROOT_DIR = process.cwd();
const CONTENT_DIR = path.join(ROOT_DIR, 'content', 'blog');
const OUTPUT_DIR = path.join(ROOT_DIR, 'public', 'blog');
const SITE_URL = 'https://edxpro.in';

marked.setOptions({
  gfm: true,
  breaks: false,
});

function escapeHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function walkMarkdownFiles(dir) {
  if (!fs.existsSync(dir)) return [];
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkMarkdownFiles(fullPath));
    } else if (entry.isFile() && entry.name.endsWith('.md')) {
      results.push(fullPath);
    }
  }
  return results;
}

function sharedStyles() {
  return `
    :root {
      color-scheme: dark;
      --bg: #050816;
      --surface: #0b1120;
      --surface-2: #111827;
      --border: #1e293b;
      --text: #e2e8f0;
      --muted: #94a3b8;
      --accent: #06b6d4;
      --accent-2: #10b981;
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      background: var(--bg);
      color: var(--text);
      font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      line-height: 1.7;
      -webkit-font-smoothing: antialiased;
    }
    a { color: #38bdf8; text-decoration: none; }
    a:hover { text-decoration: underline; }
    .container { max-width: 980px; margin: 0 auto; padding: 0 20px; }
    .nav {
      position: sticky; top: 0; z-index: 20;
      background: rgba(5, 8, 22, 0.92);
      backdrop-filter: blur(12px);
      border-bottom: 1px solid var(--border);
    }
    .nav-inner {
      max-width: 1120px; margin: 0 auto; padding: 14px 20px;
      display: flex; align-items: center; justify-content: space-between; gap: 16px;
    }
    .brand { font-weight: 800; font-size: 1.1rem; color: #fff; letter-spacing: -0.02em; }
    .brand span { color: var(--accent); }
    .nav-links { display: flex; gap: 16px; font-size: 0.875rem; align-items: center; }
    .nav-links a { color: var(--muted); font-weight: 500; }
    .nav-links a:hover { color: #fff; text-decoration: none; }
    .pill {
      display: inline-block; padding: 3px 10px; border-radius: 999px;
      font-size: 0.72rem; font-weight: 600; letter-spacing: 0.02em;
      background: rgba(6, 182, 212, 0.14); color: #67e8f9;
      border: 1px solid rgba(6, 182, 212, 0.35);
    }
    .tag {
      display: inline-block; padding: 2px 8px; border-radius: 6px;
      font-size: 0.72rem; color: #cbd5e1; background: #1e293b;
      margin: 0 6px 6px 0;
    }
    .article-shell {
      max-width: 780px; margin: 40px auto 64px; padding: 0 20px;
    }
    .breadcrumb { font-size: 0.82rem; color: var(--muted); margin-bottom: 16px; }
    .article-header h1 {
      font-size: clamp(1.85rem, 4vw, 2.5rem);
      line-height: 1.2; color: #fff; margin: 12px 0; letter-spacing: -0.025em;
    }
    .meta {
      display: flex; flex-wrap: wrap; gap: 12px; font-size: 0.85rem; color: var(--muted);
      margin-bottom: 24px;
    }
    .prose h2 { color: #fff; margin-top: 2rem; font-size: 1.45rem; letter-spacing: -0.015em; }
    .prose h3 { color: #f1f5f9; margin-top: 1.5rem; font-size: 1.15rem; }
    .prose p, .prose li { color: #cbd5e1; font-size: 1.02rem; }
    .prose code {
      background: #0f172a; border: 1px solid #1e293b; padding: 2px 6px;
      border-radius: 5px; font-size: 0.88em; color: #67e8f9;
      font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
    }
    .prose pre {
      background: #030712; border: 1px solid var(--border); border-radius: 12px;
      padding: 16px; overflow-x: auto; margin: 18px 0;
    }
    .prose pre code { background: none; border: none; padding: 0; color: #e2e8f0; }
    .prose blockquote {
      margin: 18px 0; padding: 12px 16px; border-left: 3px solid var(--accent);
      background: rgba(6, 182, 212, 0.08); border-radius: 0 8px 8px 0;
    }
    .cta-box {
      margin: 40px 0 32px; padding: 22px; border-radius: 16px;
      background: linear-gradient(135deg, rgba(6,182,212,0.14), rgba(16,185,129,0.12));
      border: 1px solid rgba(6,182,212,0.35);
      display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 16px;
    }
    .cta-btn {
      display: inline-block; padding: 10px 18px; border-radius: 10px;
      background: #06b6d4; color: #04101c; font-weight: 700; font-size: 0.9rem;
    }
    .cta-btn:hover { background: #22d3ee; text-decoration: none; }
    .grid {
      display: grid; grid-template-columns: repeat(auto-fill, minmax(290px, 1fr));
      gap: 18px; margin-top: 24px;
    }
    .card {
      display: flex; flex-direction: column; justify-content: space-between;
      padding: 20px; border-radius: 14px; background: var(--surface);
      border: 1px solid var(--border); transition: border-color 0.2s, transform 0.2s;
    }
    .card:hover { border-color: rgba(6,182,212,0.55); transform: translateY(-2px); text-decoration: none; }
    .card h2 { font-size: 1.1rem; color: #fff; margin: 10px 0 8px; line-height: 1.35; }
    .card p { font-size: 0.9rem; color: var(--muted); margin: 0 0 14px; }
    .hero { padding: 48px 0 24px; }
    .hero h1 { font-size: clamp(2rem, 4.5vw, 3rem); color: #fff; margin: 10px 0; letter-spacing: -0.03em; }
    .hero p { color: var(--muted); max-width: 680px; font-size: 1.05rem; margin: 0; }
    .controls { display: flex; flex-wrap: wrap; gap: 12px; align-items: center; margin: 24px 0 10px; }
    .search {
      flex: 1 1 260px; padding: 10px 14px; border-radius: 10px;
      border: 1px solid var(--border); background: var(--surface); color: #fff; font-size: 0.92rem;
    }
    .filter-btn {
      padding: 7px 13px; border-radius: 999px; border: 1px solid var(--border);
      background: var(--surface); color: var(--muted); font-size: 0.8rem; font-weight: 600;
      cursor: pointer;
    }
    .filter-btn.active { background: #06b6d4; color: #04101c; border-color: #06b6d4; }
    footer {
      border-top: 1px solid var(--border); margin-top: 64px; padding: 28px 20px;
      text-align: center; font-size: 0.85rem; color: var(--muted);
    }
  `;
}

function renderNavbar() {
  return `
  <nav class="nav" aria-label="Primary navigation">
    <div class="nav-inner">
      <a class="brand" href="/">edx<span>pro</span>.in</a>
      <div class="nav-links">
        <a href="/">Skill Atlas</a>
        <a href="/blog/">Engineering Blog</a>
      </div>
    </div>
  </nav>`;
}

function renderFooter() {
  return `
  <footer>
    <p>&copy; ${new Date().getFullYear()} edxpro.in &mdash; Interactive Engineering Masterclasses &amp; Technical Blog.</p>
    <p>
      <a href="/">Skill Atlas</a> &middot;
      <a href="/blog/">All Articles</a> &middot;
      <a href="/about/">About</a> &middot;
      <a href="/contact/">Contact</a> &middot;
      <a href="/privacy-policy/">Privacy Policy</a> &middot;
      <a href="/terms/">Terms</a> &middot;
      <a href="/blog/sitemap.xml">Blog Sitemap</a>
    </p>
  </footer>`;
}

function renderPostPage(post, relatedPosts) {
  const canonicalUrl = `${SITE_URL}/blog/${post.categorySlug}/${post.slug}/`;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    dateModified: post.date,
    author: { '@type': 'Organization', name: 'edxpro.in' },
    publisher: { '@type': 'Organization', name: 'edxpro.in', url: SITE_URL },
    mainEntityOfPage: canonicalUrl,
    keywords: post.tags.join(', '),
  };

  const relatedHtml = relatedPosts.length
    ? `
    <section aria-label="Related articles" style="margin-top:44px">
      <h2 style="color:#fff;font-size:1.25rem;margin-bottom:14px">Related Articles</h2>
      <div class="grid">
        ${relatedPosts
          .map(
            (r) => `
          <a class="card" href="/blog/${escapeHtml(r.categorySlug)}/${escapeHtml(r.slug)}/">
            <div>
              <span class="pill">${escapeHtml(r.category)}</span>
              <h2>${escapeHtml(r.title)}</h2>
              <p>${escapeHtml(r.excerpt)}</p>
            </div>
            <div style="font-size:0.78rem;color:#94a3b8">${escapeHtml(r.date)} &middot; ${escapeHtml(r.readTime)}</div>
          </a>`
          )
          .join('')}
      </div>
    </section>`
    : '';

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(post.title)} | edxpro.in Blog</title>
  <meta name="description" content="${escapeHtml(post.excerpt)}" />
  <meta name="keywords" content="${escapeHtml(post.tags.join(', '))}" />
  <link rel="canonical" href="${escapeHtml(canonicalUrl)}" />
  <meta property="og:type" content="article" />
  <meta property="og:title" content="${escapeHtml(post.title)}" />
  <meta property="og:description" content="${escapeHtml(post.excerpt)}" />
  <meta property="og:url" content="${escapeHtml(canonicalUrl)}" />
  <meta property="article:published_time" content="${escapeHtml(post.date)}" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${escapeHtml(post.title)}" />
  <meta name="twitter:description" content="${escapeHtml(post.excerpt)}" />
  <script type="application/ld+json">${JSON.stringify(jsonLd)}</script>
  <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-3492245629869575"
     crossorigin="anonymous"></script>
  <style>${sharedStyles()}</style>
</head>
<body>
  ${renderNavbar()}
  <main class="article-shell">
    <div class="breadcrumb">
      <a href="/">Home</a> / <a href="/blog/">Blog</a> / ${escapeHtml(post.category)}
    </div>
    <article>
      <header class="article-header">
        <span class="pill">${escapeHtml(post.category)}</span>
        <h1>${escapeHtml(post.title)}</h1>
        <div class="meta">
          <time datetime="${escapeHtml(post.date)}">${escapeHtml(post.date)}</time>
          <span>&middot;</span>
          <span>${escapeHtml(post.readTime)}</span>
        </div>
      </header>
      <div class="prose">
        ${post.html}
      </div>
      <div style="margin-top:28px">
        ${post.tags.map((t) => `<span class="tag">#${escapeHtml(t)}</span>`).join('')}
      </div>
      ${
        post.subdomainUrl
          ? `<div class="cta-box">
              <div>
                <div style="font-size:0.78rem;color:#67e8f9;font-weight:700;text-transform:uppercase;letter-spacing:0.05em">Interactive Lab</div>
                <div style="color:#fff;font-weight:700;font-size:1.05rem;margin-top:2px">Practice ${escapeHtml(post.category)} hands-on</div>
              </div>
              <a class="cta-btn" href="${escapeHtml(post.subdomainUrl)}">Open ${escapeHtml(post.category)} Studio &rarr;</a>
            </div>`
          : ''
      }
    </article>
    ${relatedHtml}
  </main>
  ${renderFooter()}
</body>
</html>`;
}

function renderIndexPage(posts, categories) {
  const canonicalUrl = `${SITE_URL}/blog/`;
  const cardsHtml = posts
    .map(
      (p) => `
      <a class="card" data-category="${escapeHtml(p.categorySlug)}" data-search="${escapeHtml(`${p.title} ${p.excerpt} ${p.category} ${p.tags.join(' ')}`.toLowerCase())}" href="/blog/${escapeHtml(p.categorySlug)}/${escapeHtml(p.slug)}/">
        <div>
          <span class="pill">${escapeHtml(p.category)}</span>
          <h2>${escapeHtml(p.title)}</h2>
          <p>${escapeHtml(p.excerpt)}</p>
        </div>
        <div style="font-size:0.78rem;color:#94a3b8">${escapeHtml(p.date)} &middot; ${escapeHtml(p.readTime)}</div>
      </a>`
    )
    .join('');

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>edxpro.in Engineering Blog — Frontend, Backend, DevOps, AI &amp; QA</title>
  <meta name="description" content="In-depth tutorials, architecture guides, and production patterns across React, Angular, Vue, Node.js, Python, Java, DevOps, AI Agents, RAG, Playwright, Selenium, and API Testing." />
  <link rel="canonical" href="${escapeHtml(canonicalUrl)}" />
  <meta property="og:type" content="website" />
  <meta property="og:title" content="edxpro.in Engineering Blog" />
  <meta property="og:description" content="Practical engineering guides across Frontend, Backend, DevOps, AI &amp; Agents, and QA Automation." />
  <meta property="og:url" content="${escapeHtml(canonicalUrl)}" />
  <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-3492245629869575"
     crossorigin="anonymous"></script>
  <style>${sharedStyles()}</style>
</head>
<body>
  ${renderNavbar()}
  <main class="container">
    <section class="hero">
      <span class="pill">${posts.length} Articles Published</span>
      <h1>Engineering Blog</h1>
      <p>Zero-fluff guides, architecture deep dives, and production lessons across Frontend, Backend, DevOps, AI Agents, and QA Automation.</p>
    </section>

    <section class="controls" aria-label="Filter articles">
      <input id="blog-search" class="search" type="search" placeholder="Search articles, tags, or topics..." />
      <button class="filter-btn active" type="button" data-filter="all">All</button>
      ${categories
        .map(
          (c) => `<button class="filter-btn" type="button" data-filter="${escapeHtml(c.slug)}">${escapeHtml(c.name)}</button>`
        )
        .join('')}
    </section>

    <section id="blog-grid" class="grid" aria-label="Article list">
      ${cardsHtml}
    </section>
  </main>
  ${renderFooter()}
  <script>
    (function () {
      const searchInput = document.getElementById('blog-search');
      const buttons = Array.from(document.querySelectorAll('.filter-btn'));
      const cards = Array.from(document.querySelectorAll('#blog-grid .card'));
      let activeCat = 'all';

      function applyFilter() {
        const q = (searchInput.value || '').trim().toLowerCase();
        cards.forEach((card) => {
          const catOk = activeCat === 'all' || card.dataset.category === activeCat;
          const qOk = !q || (card.dataset.search || '').includes(q);
          card.style.display = catOk && qOk ? 'flex' : 'none';
        });
      }

      searchInput.addEventListener('input', applyFilter);
      buttons.forEach((btn) => {
        btn.addEventListener('click', () => {
          buttons.forEach((b) => b.classList.remove('active'));
          btn.classList.add('active');
          activeCat = btn.dataset.filter || 'all';
          applyFilter();
        });
      });
    })();
  </script>
</body>
</html>`;
}

function renderSitemap(posts) {
  const urls = [
    `<url><loc>${SITE_URL}/blog/</loc><changefreq>weekly</changefreq><priority>0.9</priority></url>`,
    ...posts.map(
      (p) =>
        `<url><loc>${SITE_URL}/blog/${escapeHtml(p.categorySlug)}/${escapeHtml(p.slug)}/</loc><lastmod>${escapeHtml(p.date)}</lastmod><changefreq>monthly</changefreq><priority>0.8</priority></url>`
    ),
  ];
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join('\n')}
</urlset>`;
}

function buildBlog() {
  const today = new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Kolkata' });
  const files = walkMarkdownFiles(CONTENT_DIR);
  const allPosts = files.map((filePath) => {
    const raw = fs.readFileSync(filePath, 'utf8');
    const { data, content } = matter(raw);
    const rel = path.relative(CONTENT_DIR, filePath);
    const parts = rel.split(path.sep);
    const categorySlug = parts.length > 1 ? parts[0].toLowerCase() : 'general';
    const slug = path.basename(filePath, '.md');

    return {
      slug,
      categorySlug,
      title: data.title || slug,
      category: data.category || categorySlug,
      date: String(data.date || today),
      draft: Boolean(data.draft),
      readTime: data.readTime || '5 min read',
      excerpt: data.excerpt || '',
      subdomainUrl: typeof data.subdomainUrl === 'string' ? data.subdomainUrl : '',
      tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
      html: marked.parse(content),
    };
  });

  const draftPosts = allPosts.filter((p) => p.draft);
  const scheduledPosts = allPosts.filter((p) => !p.draft && p.date > today);
  const posts = allPosts.filter((p) => !p.draft && p.date <= today);

  posts.sort((a, b) => (b.date > a.date ? 1 : b.date < a.date ? -1 : a.title.localeCompare(b.title)));

  console.log(
    `[build-blog] IST date=${today} | published=${posts.length} | draft=${draftPosts.length} | scheduled=${scheduledPosts.length}`
  );

  fs.rmSync(OUTPUT_DIR, { recursive: true, force: true });
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });

  const categoryMap = new Map();
  for (const post of posts) {
    if (!categoryMap.has(post.categorySlug)) {
      categoryMap.set(post.categorySlug, { slug: post.categorySlug, name: post.category });
    }
    const postDir = path.join(OUTPUT_DIR, post.categorySlug, post.slug);
    fs.mkdirSync(postDir, { recursive: true });
    const related = posts.filter((p) => p.slug !== post.slug).slice(0, 3);
    fs.writeFileSync(path.join(postDir, 'index.html'), renderPostPage(post, related), 'utf8');
  }

  const categories = Array.from(categoryMap.values()).sort((a, b) => a.name.localeCompare(b.name));
  fs.writeFileSync(path.join(OUTPUT_DIR, 'index.html'), renderIndexPage(posts, categories), 'utf8');
  fs.writeFileSync(path.join(OUTPUT_DIR, 'sitemap.xml'), renderSitemap(posts), 'utf8');
  fs.writeFileSync(
    path.join(OUTPUT_DIR, 'posts.json'),
    JSON.stringify(
      posts.map(({ html, ...meta }) => meta),
      null,
      2
    ),
    'utf8'
  );

  console.log(`[build-blog] Generated ${posts.length} article(s) in public/blog/`);
}

buildBlog();
