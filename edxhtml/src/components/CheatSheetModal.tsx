import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Copy, Check, Search, FileCode, Layers, Shield, Image, Globe, Sliders } from 'lucide-react';
import { sounds } from '../utils/sound';

interface CheatSheetModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface CheatItem {
  category: 'Semantics' | 'Interactive' | 'Forms' | 'Media' | 'A11y' | 'HeadSEO' | 'WebComponents';
  title: string;
  syntax: string;
  desc: string;
}

const cheatItems: CheatItem[] = [
  // Semantics
  {
    category: 'Semantics',
    title: 'Semantic Document Landmarks',
    syntax: `<header>\n  <nav aria-label="Main Navigation">...</nav>\n</header>\n<main id="main-content">\n  <article>\n    <h1>Article Title</h1>\n  </article>\n</main>\n<aside aria-label="Complementary"></aside>\n<footer>...</footer>`,
    desc: 'Automatically maps to ARIA landmarks (banner, navigation, main, contentinfo). Screen readers can jump between them.'
  },
  {
    category: 'Semantics',
    title: '<time datetime="..."> Machine-Readable Dates',
    syntax: `<p>Published on <time datetime="2026-11-19T20:00:00Z">Nov 19, 2026</time></p>`,
    desc: 'Provides structured ISO 8601 timestamps for search engines, screen readers, and calendar imports.'
  },
  {
    category: 'Semantics',
    title: '<figure> & <figcaption> Semantic Illustrations',
    syntax: `<figure>\n  <img src="chart.svg" alt="Quarterly Revenue Growth" />\n  <figcaption>Figure 1: Q4 Cloud Platform Metrics</figcaption>\n</figure>`,
    desc: 'Pairs visual illustrations, code snippets, or diagrams with their definitive caption in the accessibility tree.'
  },

  // Interactive Elements
  {
    category: 'Interactive',
    title: 'HTML Invoker Commands API (2026 Baseline)',
    syntax: `<!-- Open modal with Zero JavaScript: -->\n<button commandfor="my-dialog" command="show-modal">Open Modal</button>\n\n<dialog id="my-dialog">\n  <p>Accessible Modal Content</p>\n  <!-- Close modal: -->\n  <button commandfor="my-dialog" command="close">Dismiss</button>\n</dialog>\n\n<!-- Popover Invoker: -->\n<button commandfor="my-pop" command="toggle-popover">Toggle Popover</button>\n<div id="my-pop" popover="auto">Popover content</div>`,
    desc: 'Native Baseline attribute API. Replaces addEventListener("click") boilerplate, keeps aria-expanded in sync, and automatically restores focus.'
  },
  {
    category: 'Interactive',
    title: '<dialog> Native Modal & Top Layer',
    syntax: `<dialog id="vaultDialog">\n  <form method="dialog">\n    <h2>Secure Confirmation</h2>\n    <button value="cancel">Cancel</button>\n    <button value="confirm">Confirm</button>\n  </form>\n</dialog>\n\n<script>\n  const d = document.getElementById('vaultDialog');\n  d.showModal(); // Opens in Top Layer with focus trap + ::backdrop!\n</script>`,
    desc: 'Native browser modal dialog. Traps keyboard focus, listens for Escape key, and renders on top of all z-indexes.'
  },
  {
    category: 'Interactive',
    title: 'Popover API (Pure Declarative - Zero JS)',
    syntax: `<button popovertarget="userMenu">Account Menu</button>\n\n<div id="userMenu" popover="auto">\n  <nav>\n    <a href="/profile">Profile</a>\n    <a href="/settings">Settings</a>\n  </nav>\n</div>`,
    desc: 'Light-dismiss popovers promoted to Top Layer without JavaScript. Clicking outside or pressing Escape auto-dismisses.'
  },
  {
    category: 'Interactive',
    title: 'Exclusive Accordions with <details name="...">',
    syntax: `<details name="faq" open>\n  <summary>What is HTML5 Living Standard?</summary>\n  <p>The continuously maintained web platform specification by WHATWG.</p>\n</details>\n<details name="faq">\n  <summary>Why avoid div soup?</summary>\n  <p>Div tags lack accessibility roles and hurt SEO.</p>\n</details>`,
    desc: 'HTML 2024/2026 feature: Shared "name" attribute creates native accordions where opening one automatically closes others.'
  },

  // Forms & Validation
  {
    category: 'Forms',
    title: 'Customizable <select> & <selectedcontent> (2026 Baseline)',
    syntax: `<select style="appearance: base-select">\n  <button>\n    <!-- Mirrors the rich HTML of selected option: -->\n    <selectedcontent></selectedcontent>\n  </button>\n  <option value="usd">\n    <span>🇺🇸</span> <strong>USD</strong> ($)\n  </option>\n  <option value="eur">\n    <span>🇪🇺</span> <strong>EUR</strong> (€)\n  </option>\n</select>`,
    desc: 'appearance: base-select unlocks native <select> styling. <option> elements accept rich HTML (icons, flags, badges), rendered in <selectedcontent>.'
  },
  {
    category: 'Forms',
    title: 'Native Constraint Validation Attributes',
    syntax: `<form action="/submit" method="POST">\n  <input type="email" required placeholder="user@domain.com" />\n  <input type="password" required minlength="8" />\n  <input type="number" min="1" max="100" />\n  <input type="text" pattern="[A-Z]{3}-[0-9]{4}" title="Format: ABC-1234" />\n  <button type="submit">Submit</button>\n</form>`,
    desc: 'Declarative browser validation without JavaScript libraries. Enforces email formats, lengths, and regex patterns.'
  },
  {
    category: 'Forms',
    title: 'element.setCustomValidity() & ValidityState',
    syntax: `const input = document.getElementById('coupon');\nif (!input.value.startsWith('HTML2026-')) {\n  input.setCustomValidity('Voucher must start with "HTML2026-"');\n} else {\n  input.setCustomValidity(''); // Clears error\n}\nconsole.log(input.validity.customError); // true / false`,
    desc: 'Custom business logic integrated directly into the browser native validation lifecycle and UI tooltip.'
  },
  {
    category: 'Forms',
    title: 'Modern Autocomplete Tokens',
    syntax: `<!-- SMS One-Time Passcode (OTP) -->\n<input type="text" autocomplete="one-time-code" inputmode="numeric" />\n<!-- Credit Card -->\n<input type="text" autocomplete="cc-number" />\n<input type="text" autocomplete="cc-exp" />`,
    desc: 'Signals mobile operating systems and password managers to auto-fill SMS 2FA codes and payment credentials.'
  },

  // Responsive Media
  {
    category: 'Media',
    title: '<picture> Art Direction & Format Ladders',
    syntax: `<picture>\n  <!-- 1. Next-Gen format for mobile -->\n  <source media="(max-width: 639px)" srcset="hero-square.avif" type="image/avif" />\n  <!-- 2. Next-Gen format for desktop -->\n  <source media="(min-width: 640px)" srcset="hero-wide.avif" type="image/avif" />\n  <!-- 3. WebP Fallback -->\n  <source srcset="hero-wide.webp" type="image/webp" />\n  <!-- 4. Universal Fallback with explicit aspect ratio -->\n  <img src="hero-fallback.jpg" width="1200" height="675" alt="Production Hero" fetchpriority="high" />\n</picture>`,
    desc: 'Art-directs crops across viewports and serves AVIF/WebP with explicit width/height to eliminate Layout Shift (CLS).'
  },
  {
    category: 'Media',
    title: 'loading="lazy" & fetchpriority="high"',
    syntax: `<!-- LCP Hero Image: Preload immediately -->\n<img src="hero.avif" fetchpriority="high" loading="eager" width="1200" height="600" alt="Hero" />\n\n<!-- Below-the-fold Image: Defer network request until scrolled -->\n<img src="footer-thumb.avif" loading="lazy" decoding="async" width="400" height="300" alt="Thumb" />`,
    desc: 'Native browser prioritization. Boosts Largest Contentful Paint (LCP) and reduces initial network bandwidth.'
  },

  // Accessibility (A11y)
  {
    category: 'A11y',
    title: 'The inert Attribute (Native Focus & Interaction Lock)',
    syntax: `<!-- Freeze entire background DOM tree when modal or drawer is active: -->\n<main inert>\n  <button>Cannot be focused or clicked!</button>\n  <p>Completely invisible to screen readers while inert.</p>\n</main>\n\n<!-- JavaScript Toggle: -->\ndocument.querySelector('main').inert = isDrawerOpen;`,
    desc: 'Native HTML boolean attribute. Removes an entire DOM subtree from pointer events, keyboard navigation, and the Accessibility Tree without manual focus traps.'
  },
  {
    category: 'A11y',
    title: 'First Rule of ARIA',
    syntax: `<!-- ❌ BAD: Redundant or fake ARIA -->\n<div role="button" tabindex="0" onclick="save()">Save</div>\n\n<!-- ✅ GOOD: Native HTML element -->\n<button type="button" onclick="save()">Save</button>`,
    desc: '"If you can use a native HTML element or attribute with the semantics and behavior already built in, do so instead of re-purposing an element with ARIA."'
  },
  {
    category: 'A11y',
    title: 'aria-live="polite" vs "assertive"',
    syntax: `<!-- Polite: Screen reader finishes current speech before announcing -->\n<div aria-live="polite" aria-atomic="true">\n  Item added to shopping cart\n</div>\n\n<!-- Assertive (or role="alert"): Interrupts speech immediately -->\n<div role="alert">\n  Payment failed. Card expired.\n</div>`,
    desc: 'Ensures dynamic single-page content updates (toasts, timers, notifications) are spoken by screen readers.'
  },

  // Head & SEO / Performance
  {
    category: 'HeadSEO',
    title: 'Speculation Rules API (<script type="speculationrules">)',
    syntax: `<script type="speculationrules">\n{\n  "prerender": [\n    {\n      "source": "document",\n      "where": { "and": [{ "href_matches": "/*" }] },\n      "eagerness": "moderate"\n    }\n  ],\n  "prefetch": [\n    {\n      "source": "list",\n      "urls": ["/next-page", "/cart"]\n    }\n  ]\n}\n</script>`,
    desc: 'Modern JSON-based standard replacing legacy <link rel="prefetch">. Pre-renders pages in background for instant 0ms navigations.'
  },

  // Web Components
  {
    category: 'WebComponents',
    title: 'Declarative Shadow DOM (SSR Compatible)',
    syntax: `<custom-card>\n  <template shadowrootmode="open">\n    <style>\n      :host { display: block; border: 1px solid #f97316; border-radius: 12px; }\n      ::slotted(h3) { color: #f97316; }\n    </style>\n    <slot name="title"></slot>\n    <slot></slot>\n  </template>\n  <h3 slot="title">Card Title</h3>\n  <p>Slotted card body content in light DOM.</p>\n</custom-card>`,
    desc: 'Server-side rendered Web Components without JavaScript execution. Standardized native scoped styles and slot projection.'
  }
];

export const CheatSheetModal: React.FC<CheatSheetModalProps> = ({ isOpen, onClose }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  if (!isOpen) return null;

  const categories = ['All', 'Semantics', 'Interactive', 'Forms', 'Media', 'A11y', 'HeadSEO', 'WebComponents'];

  const filteredItems = cheatItems.filter(item => {
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    const matchesSearch = searchQuery === '' ||
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.desc.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.syntax.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleCopy = (id: string, text: string) => {
    sounds.playClick();
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/75 backdrop-blur-md"
        />

        {/* Modal Dialog Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 10 }}
          className="relative w-full max-w-4xl bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden z-10 flex flex-col max-h-[85vh]"
        >
          {/* Header */}
          <div className="p-5 border-b border-slate-800 bg-slate-950/60 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-orange-500/10 border border-orange-500/30 flex items-center justify-center text-orange-400">
                <FileCode className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  HTML5 Living Standard Quick Reference
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-orange-500/20 text-orange-300 border border-orange-500/30">
                    WHATWG 2026
                  </span>
                </h3>
                <p className="text-xs text-slate-400">
                  Production syntax for semantic landmarks, dialog, popovers, constraint validation, and web components.
                </p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Search & Category Filter Controls */}
          <div className="p-4 border-b border-slate-800 bg-slate-900/60 space-y-3">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Search syntax, attributes, APIs..."
                className="w-full pl-9 pr-4 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-orange-500 transition-colors"
              />
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 custom-scrollbar">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => {
                    sounds.playClick();
                    setSelectedCategory(cat);
                  }}
                  className={`px-3 py-1 rounded-lg text-xs font-mono font-medium transition-all whitespace-nowrap cursor-pointer ${
                    selectedCategory === cat
                      ? 'bg-orange-500 text-slate-950 font-bold shadow-md shadow-orange-500/20'
                      : 'bg-slate-950/70 text-slate-400 hover:text-slate-200 border border-slate-800'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Cheat Sheet Items Grid */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 custom-scrollbar">
            {filteredItems.length === 0 ? (
              <div className="py-16 text-center text-slate-500 text-xs font-mono">
                No matching reference items found.
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredItems.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800/80 hover:border-slate-700 transition-all flex flex-col justify-between space-y-3 group"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-orange-500/10 text-orange-400 border border-orange-500/20 font-bold uppercase">
                          {item.category}
                        </span>
                        <button
                          onClick={() => handleCopy(`${item.title}-${idx}`, item.syntax)}
                          className="p-1 rounded text-slate-500 hover:text-white transition-colors cursor-pointer"
                          title="Copy snippet"
                        >
                          {copiedId === `${item.title}-${idx}` ? (
                            <Check className="w-3.5 h-3.5 text-orange-400" />
                          ) : (
                            <Copy className="w-3.5 h-3.5" />
                          )}
                        </button>
                      </div>

                      <h4 className="text-xs sm:text-sm font-bold text-white mb-1">
                        {item.title}
                      </h4>
                      <p className="text-[11px] text-slate-400 leading-relaxed mb-2">
                        {item.desc}
                      </p>
                    </div>

                    <div className="p-3 rounded-xl bg-slate-900 border border-slate-800/80 font-mono text-[11px] text-orange-300 overflow-x-auto">
                      <pre><code>{item.syntax}</code></pre>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
