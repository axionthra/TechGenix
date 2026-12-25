import { hospital, store, warehouse } from "./illustrations";
import { AiEngineDiagram } from "./ai-engine-diagram";
import { details } from "./details";
import { verticalPages } from "./vertical-pages";
import {
  healthcarePages,
  healthcareStyles,
  healthcareScripts,
  renderHealthcareSubnav,
} from "./healthcare-pages";

interface Page {
  path: string;
  title: string;
  description: string;
  content: string;
  styles?: string;
  scripts?: string;
  healthcare?: boolean;
}

const ASSET_VER = '20261224g';

const commonHead = `
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#0b111d">
<meta name="color-scheme" content="dark light">
<script src="/assets/theme-boot.js?v=${ASSET_VER}"></script>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&amp;family=JetBrains+Mono:wght@400;500;600&amp;display=swap">
<link rel="icon" type="image/svg+xml" href="data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%22220%20253%20232%20250%22%3E%3Cpath%20fill%3D%22%2307122b%22%20d%3D%22M231%20491V417L331%20262V337Z%22/%3E%3Cpath%20fill%3D%22%231b2f97%22%20d%3D%22M441%20491V417L341%20262V337Z%22/%3E%3Cpath%20fill%3D%22%2314b0ab%22%20d%3D%22M241%20494L284%20427L336%20401L388%20427L431%20494L336%20446Z%22/%3E%3C/svg%3E">
<meta property="og:type" content="website">
<meta property="og:locale" content="en_US">
<meta property="og:site_name" content="AURALANE">
<meta property="og:image" content="https://www.auralanesolutions.com/assets/auralane.webp">
<meta property="og:image:type" content="image/webp">
<meta property="og:image:alt" content="AURALANE">
<meta property="og:image:width" content="1344">
<meta property="og:image:height" content="756">
<meta name="twitter:card" content="summary_large_image">
`;
const siteStyles = `<link rel="stylesheet" href="/assets/axionethra.css?v=${ASSET_VER}">
<link rel="stylesheet" href="/assets/home.css?v=${ASSET_VER}">
<link rel="stylesheet" href="/assets/navigation.css?v=${ASSET_VER}">`;
const themeToggleButton = `<button class="theme-toggle" id="theme-toggle" type="button" aria-label="Switch to light theme" aria-pressed="true" title="Toggle light and dark theme"><svg class="ico-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg><svg class="ico-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg></button>`;

function auralaneLogo(compact = false): string {
  const w = compact ? 26 : 30;
  const h = compact ? 30 : 34;
  return `<span class="al-logo${compact ? ' al-logo--sm' : ''}"><svg class="al-mark" width="${w}" height="${h}" viewBox="0 0 320 360" fill="none" aria-hidden="true"><polygon class="al-mark-l" points="153.5,11 10.5,232 10.5,343 153.5,119"/><polygon class="al-mark-r" points="166.5,11 309.5,232 309.5,343 166.5,119"/><polygon class="al-mark-b" points="160,211 233,251.5 303.5,352 160,277 16.5,352 87,251.5"/></svg><span class="al-word">AURALANE</span></span>`;
}

const navigation = `<header class="tg"><a class="skip-link" href="#main-content">Skip to main content</a><div class="tgbar"><a class="tgbrand" href="/" aria-label="AURALANE home">${auralaneLogo(false)}</a><button class="tgl" type="button" aria-expanded="false" aria-controls="tgmenu">Menu</button><nav id="tgmenu" aria-label="Main">
<div class="tgitem"><a data-page="home" href="/">Home</a></div>
<div class="tgitem"><a data-page="about-us" href="/about">About Us</a></div>
<div class="tgitem"><a data-page="solutions" href="/solutions">Solutions</a><button type="button" aria-expanded="false" aria-label="Toggle Solutions links" aria-controls="menu-solutions"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="m3 6 5 5 5-5" fill="none" stroke="currentColor" stroke-width="1.8"/></svg></button>
<div class="tgsub" id="menu-solutions"><div class="tginfo"><strong>Solutions</strong><p>Explore solutions for each industry.</p><a href="/solutions">Explore Solutions <span aria-hidden="true">→</span></a></div><div class="tglist"><a href="/healthcare">Healthcare</a><a href="/solutions#health-data">Healthcare data exchange</a><a href="/solutions#claims">Claims and payments</a><a href="/solutions#commerce">Omnichannel retail</a><a href="/solutions#logistics">Warehouse and transportation</a><a href="/solutions#planning">Retail planning</a></div></div></div>
<div class="tgitem"><a data-page="our-services" href="/services">Services</a><button type="button" aria-expanded="false" aria-label="Toggle Services links" aria-controls="menu-our-services"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="m3 6 5 5 5-5" fill="none" stroke="currentColor" stroke-width="1.8"/></svg></button>
<div class="tgsub" id="menu-our-services"><div class="tginfo"><strong>Services</strong><p>Find integration and implementation services for the systems you use.</p><a href="/services">Explore Services <span aria-hidden="true">→</span></a></div><div class="tglist"><a href="/healthcare">Healthcare</a><a href="/services#interfaces">Healthcare interface integration</a><a href="/services#azure">Azure integration</a><a href="/services#manhattan">Manhattan Active implementation</a><a href="/services#blue-yonder">Blue Yonder implementation</a></div></div></div>
<div class="tgitem"><a data-page="our-products" href="/products">Products</a><button type="button" aria-expanded="false" aria-label="Toggle Products links" aria-controls="menu-our-products"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="m3 6 5 5 5-5" fill="none" stroke="currentColor" stroke-width="1.8"/></svg></button>
<div class="tgsub" id="menu-our-products"><div class="tginfo"><strong>Products</strong><p>Explore the five Auralane products for healthcare teams.</p><a href="/products">Explore Products <span aria-hidden="true">→</span></a></div><div class="tglist"><a href="/healthcare/products/gateway-agent">Auralane Healthcare Gateway</a><a href="/healthcare/products/integration-engine">Integration &amp; Exchange</a><a href="/healthcare/products/monitoring">Operations &amp; Monitoring</a><a href="/healthcare/products/revenue-intelligence">Auralane Revenue Intelligence</a><a href="/healthcare/products/auralane-ai">Auralane AI</a></div></div></div>
<div class="tgitem"><a data-page="our-platform" href="/platform">Platform</a><button type="button" aria-expanded="false" aria-label="Toggle Platform links" aria-controls="menu-our-platform"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="m3 6 5 5 5-5" fill="none" stroke="currentColor" stroke-width="1.8"/></svg></button>
<div class="tgsub" id="menu-our-platform"><div class="tginfo"><strong>Platform</strong><p>Follow a message from your network to the cloud.</p><a href="/platform">Explore Platform <span aria-hidden="true">→</span></a></div><div class="tglist"><a href="/healthcare/platform">Healthcare Platform</a><a href="/platform#intake">01 Receive and validate</a><a href="/platform#routing">02 Deliver and route</a><a href="/platform#review">03 Trace and resolve</a></div></div></div>
<div class="tgitem"><a data-page="who-we-serve" href="/who-we-serve">Who We Serve</a><button type="button" aria-expanded="false" aria-label="Toggle Who We Serve links" aria-controls="menu-who-we-serve"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="m3 6 5 5 5-5" fill="none" stroke="currentColor" stroke-width="1.8"/></svg></button>
<div class="tgsub" id="menu-who-we-serve"><div class="tginfo"><strong>Who We Serve</strong><p>Find products and services for your industry and team.</p><a href="/who-we-serve">Explore Who We Serve <span aria-hidden="true">→</span></a></div><div class="tglist"><a href="/healthcare/who-we-serve">Healthcare ecosystem</a><a href="/who-we-serve#hospitals">Hospitals and health systems</a><a href="/who-we-serve#labs">Laboratories and health tech vendors</a><a href="/who-we-serve#billing">Revenue cycle teams</a><a href="/who-we-serve#retailers">Retailers and store teams</a><a href="/who-we-serve#distribution">Distributors and logistics teams</a></div></div></div>
</nav><div class="tgactions">${themeToggleButton}<a class="tgcta" href="/contact">Book a demo</a></div></div></header>`;

const footerStyles = `<style>
.af{background:var(--bg-2);color:var(--text-2);font:400 14.5px/1.6 var(--sans);border:0;border-top:1px solid var(--line)}
.af-inner{width:100%;max-width:var(--wrap);margin-inline:auto;padding-inline:28px}
.af-main,.af nav{display:grid;gap:2.5rem}
.af-main{grid-template-columns:.85fr 2.65fr;padding:clamp(42px,5vw,64px) 0 38px}
.af nav{align-items:start;grid-template-columns:repeat(4,minmax(0,1fr));gap:1.5rem}
.af a{display:flex;align-items:center;width:fit-content;max-width:100%;color:var(--grey);font:inherit;min-height:34px;text-decoration:none;margin:0;transition:color .18s}
.af a:hover{color:var(--accent);text-decoration:underline;text-underline-offset:4px}
.af a:focus-visible{outline:2px solid var(--accent);outline-offset:3px}
.af .af-logo{display:inline-flex;align-items:center;text-decoration:none}
.af .af-logo:hover{text-decoration:none}
.af .af-demo{font-family:var(--mono);font-size:11.5px;letter-spacing:.1em;text-transform:uppercase;color:var(--accent);font-weight:600;gap:8px;margin-top:16px}
.af h2{font-family:var(--mono);font-size:11px;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:var(--text);margin:4px 0 12px}
.af-base{border-top:1px solid var(--line);display:flex;flex-wrap:wrap;align-items:center;gap:8px 24px;padding:18px 0 24px;color:var(--grey);font-size:13px}
.af-base small{font:inherit;margin-right:auto}
@media(max-width:1050px){.af-main{grid-template-columns:1fr}.af a{min-height:42px}}
@media(max-width:720px){.af nav{grid-template-columns:repeat(2,minmax(0,1fr))}.af-base small{width:100%}.af h2{margin-bottom:6px}}
@media(max-width:640px){.af-inner{padding-inline:18px}}
@media(max-width:360px){.af nav{grid-template-columns:1fr}}
</style>`;

const footerGroups = [
  ["Expertise", [["Solutions", "/solutions"], ["Services", "/services"], ["Products", "/products"], ["Platform", "/platform"]]],
  ["Industries", [["Healthcare", "/healthcare"], ["Retail", "/retail"], ["Supply Chain", "/supply-chain"], ["Who We Serve", "/who-we-serve"]]],
  ["Auralane Healthcare", [["Overview", "/healthcare"], ["Healthcare Gateway", "/healthcare/products/gateway-agent"], ["Product Suite", "/healthcare/products"], ["Pricing", "/healthcare/pricing"]]],
  ["Company", [["About Us", "/about"], ["Leadership", "/leadership"], ["Contact", "/contact"]]]
] as const;

const footer = `<footer class="af" id="site-footer">
  <div class="af-inner">
    <div class="af-main">
      <div>
        <a class="af-logo" href="/" aria-label="AURALANE home">${auralaneLogo(true)}</a>
        <a class="af-demo" href="/contact">Book a demo <span aria-hidden="true">→</span></a>
      </div>
      <nav aria-label="Footer">
        ${footerGroups.map(([heading, links]) => `<div>
          <h2>${heading}</h2>
          ${links.map(([label, href]) => `<a href="${href}">${label}</a>`).join("")}
        </div>`).join("")}
      </nav>
    </div>
    <div class="af-base">
      <small>© ${new Date().getUTCFullYear()} Auralane Solutions. Trademarks belong to their respective owners.</small>
      <a href="/credits">Photo credits</a>
      <a href="#page-start">Back to top <span aria-hidden="true">↑</span></a>
    </div>
  </div>
</footer>`;

const pages: Page[] = [
  {path: `/`, title: `AURALANE | Healthcare, Retail &amp; Supply Chain`, description: `At Auralane Solutions, we specialize in technology for Healthcare, Retail and Supply Chain—building digital platforms grounded in master data management, data governance, cloud, and AI-driven analytics.`,
   content: `<div id="home" class="view">
<section class="home-hero" aria-labelledby="industry-heading">
<div class="wrap home-hero-grid">
<div class="home-hero-copy">
<h1 class="sr-only" id="industry-heading">Auralane Solutions — Technology for Healthcare, Retail and Supply Chain</h1>
<p class="home-hero-text">At <strong>Auralane Solutions</strong>, we specialize in technology for Healthcare, Retail and Supply Chain. We build digital platforms, modernize store solutions, and connect warehouse, transportation, order and clinical systems. Underpinning it all is our focus on master data management and data governance, so your teams work from consistent, trusted data. With expertise in application development, cloud and AI-driven analytics, we help you replace legacy workflows with reliable, cost-effective solutions built for measurable impact.</p>
<a class="home-hero-btn" href="#industries">Explore our industries <span aria-hidden="true">↓</span></a>
</div>
<div class="home-hero-art">
${AiEngineDiagram}
</div>
</div>
</section>
<section class="wrap home-sectors" id="industries" aria-label="Industries">
<div class="sectors">
<article aria-labelledby="healthcare-heading">
<figure>${hospital}</figure>
<div class="copy"><h2 id="healthcare-heading">Healthcare</h2>
<p>Auralane helps hospitals and labs exchange clinical data and helps billing teams track claims and payments.</p>
<div class="tools"><b>Auralane Healthcare</b>HL7 v2 over MLLP, FHIR R4, X12 EDI, Azure Service Bus and Blob Storage</div>
<a href="/healthcare">Explore Healthcare <span aria-hidden="true">→</span></a>
</div></article>
<article aria-labelledby="retail-heading">
<figure>${store}</figure>
<div class="copy"><h2 id="retail-heading">Retail</h2>
<p>We help retailers manage orders, store checkout and inventory across online and in-store sales.</p>
<div class="tools"><b>Manhattan ActiveOrder and ActiveStore</b>Blue Yonder Order Management and Retail Planning</div>
<a href="/retail">Explore Retail <span aria-hidden="true">→</span></a>
</div></article>
<article aria-labelledby="supply-chain-heading">
<figure>${warehouse}</figure>
<div class="copy"><h2 id="supply-chain-heading">Supply Chain</h2>
<p>We help distribution and logistics teams manage warehouse operations, plan transportation and coordinate shipments.</p>
<div class="tools"><b>Manhattan ActiveWarehouse and ActiveTransportation</b>Blue Yonder Warehouse Management and Transportation Management</div>
<a href="/supply-chain">Explore Supply Chain <span aria-hidden="true">→</span></a>
</div></article>
</div></section></div>
`},
  ...verticalPages,
  ...details,
  ...healthcarePages.map(page => ({
    ...page,
    styles: healthcareStyles,
    scripts: healthcareScripts,
    healthcare: true,
  })),
];

function header(path: string): string {
  const escaped = path.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return navigation.replace(
    new RegExp(`(<a\\s+data-page="[^"]+"\\s+href="${escaped}")>`),
    '$1 aria-current="page">'
  );
}

function render(page: Page): string {
  const canonical = 'https://www.auralanesolutions.com' + page.path;
  const topBar = page.healthcare
    ? renderHealthcareSubnav(page.path, auralaneLogo(false), themeToggleButton)
    : header(page.path);
  return `<!doctype html>
<html lang="en" data-theme="dark" data-scroll-behavior="smooth">
<head>${commonHead}
<title>${page.title}</title>
<meta name="description" content="${page.description}">
<meta property="og:title" content="${page.title}">
<meta property="og:description" content="${page.description}">
<meta property="og:url" content="${canonical}">
<link rel="canonical" href="${canonical}">
${page.styles ?? siteStyles}
${footerStyles}
</head>
<body id="page-start" tabindex="-1">
${topBar}
<main id="main-content" tabindex="-1">${page.content}</main>
${footer}
${page.scripts ?? ""}
<script src="/assets/site-nav.js?v=${ASSET_VER}" defer></script>
</body></html>`;
}

export const documents = pages.map(page => ({path: page.path, markup: render(page)}));

export const robotsTxt = `User-agent: *
Allow: /
Sitemap: https://www.auralanesolutions.com/sitemap.xml
`;

export const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map(page => `  <url><loc>https://www.auralanesolutions.com${page.path}</loc></url>`).join("\n")}
</urlset>
`;

// Reject stale navigation, relative asset paths, placeholder emails, and duplicate routes before building the container.
const routes = new Map(documents.map(doc => [doc.path, doc.markup]));
if (routes.size !== documents.length) throw new Error('Duplicate route');
for (const {path, markup} of documents) {
  if (!markup.includes('<h1') || !markup.includes('name="viewport"') || /(href|src)="[^"]*\.html/i.test(markup)) {
    throw new Error('Invalid page ' + path);
  }
  if (/(?:href|src|srcset)="[^"]*(?:^|[,\s])assets\//i.test(markup)) {
    throw new Error('Relative asset path missing leading slash on ' + path);
  }
  if (/mailto:[^"'\s]+\.example\b/i.test(markup)) {
    throw new Error('Placeholder .example email left on ' + path);
  }
  for (const [,href] of markup.matchAll(/<a [^>]*href="([^"]+)"/g)) {
    if (!href.startsWith('/') && !href.startsWith('#')) continue;
    const [route,fragment] = href.split('#');
    const target = routes.get(route || path);
    if (!target || (fragment && !target.includes('id="' + fragment + '"'))) {
      throw new Error('Broken link on ' + path + ' to ' + href);
    }
  }
}
