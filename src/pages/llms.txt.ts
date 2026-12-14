import type { APIRoute } from 'astro';
import { posts } from '../data/posts';
import { site } from '../data/site';

// /llms.txt: Markdown summary of the site for AI assistants (llmstxt.org).
// Rendered at build time; blog posts come from src/data/posts.ts, the same list as the blog.
const oneLine = (s: string) => s.replace(/\s+/g, ' ').trim();
const url = (p: string) => `${site.url}${p}`;

const MAIN: [string, string, string][] = [
  ['Buy IPTV Subscription Online', '/', '34,000+ live channels and 130,000+ movies & series in 4K, plans, devices and support'],
  ['Best IPTV Subscription in the USA', '/iptv-usa', 'US sports, news and local networks in 4K on Firestick, Smart TV, Roku and mobile'],
  ['Buy IPTV Subscription: Cheap & Premium Plans', '/buy-iptv-subscription', 'Plans, prices, instant activation and the 7-day money-back guarantee'],
  ['Best IPTV Service (2026)', '/best-iptv-service', 'What to look for in channels, reliability, 4K quality, devices and support'],
  ['IPTV Service Providers', '/iptv-service-providers', 'What separates a reliable IPTV provider from the rest'],
  ['IPTV Streaming Services', '/iptv-streaming-services', 'How live TV, sports and movies stream over the internet'],
  ['4K IPTV', '/iptv-4k', 'Ultra HD live channels, sports and movies'],
  ['Installation Guide', '/apps', 'Step-by-step setup for IBO Player Pro and HotPlayer on any device'],
  ['IPTV FAQ', '/faq', 'How IPTV works, devices, setup, pricing, refunds and buffering fixes'],
  ['About Us', '/about', 'Who we are and what we offer'],
  ['Contact', '/contact', 'Orders, setup help, renewals and account questions, 24/7 on WhatsApp and email'],
  ['Blog', '/blog', 'IPTV guides and tips'],
];

export const GET: APIRoute = () => {
  const list = [...posts]
    .sort((a, b) => b.date.localeCompare(a.date))
    .map((p) => `- [${oneLine(p.title)}](${url(`/blog/${p.slug}`)}): ${oneLine(p.excerpt)}`)
    .join('\n');

  const body = `# ${site.name}

> ${oneLine(site.description)}

${site.name} (${site.domain}) sells IPTV subscriptions. Support: ${site.email}.

## Main pages

${MAIN.map(([t, p, d]) => `- [${t}](${url(p)}): ${d}`).join('\n')}

## Blog posts

${list}

## Optional

- [Privacy Policy](${url('/privacy')})
- [Refund Policy](${url('/refund')})
- [Terms of Service](${url('/terms')})
- [DMCA and Copyright Policy](${url('/dmca')})
- [Sitemap](${url('/sitemap-index.xml')})
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
