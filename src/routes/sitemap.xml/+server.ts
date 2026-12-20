import { topics, authors, works, quotes } from '$lib/data';

const SITE = 'https://traditionapostolique.fr';

type Entry = { loc: string };

const STATIC_ROUTES: Entry[] = [
	{ loc: '/' },
	{ loc: '/sujets' },
	{ loc: '/peres' },
	{ loc: '/oeuvres' },
	{ loc: '/recherche' },
	{ loc: '/a-propos' },
	{ loc: '/mentions-legales' }
];

export const prerender = true;

export function GET() {
	const entries: Entry[] = [
		...STATIC_ROUTES,
		...topics.map((t) => ({
			loc: `/sujets/${t.slug}`
		})),
		...authors.map((a) => ({
			loc: `/peres/${a.slug}`
		})),
		...works.map((w) => ({
			loc: `/oeuvres/${w.slug}`
		})),
		...quotes.map((q) => ({
			loc: `/citation/${q.id}`
		}))
	];

	const body =
		`<?xml version="1.0" encoding="UTF-8"?>\n` +
		`<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
		entries.map((e) => `  <url><loc>${SITE}${e.loc}</loc></url>`).join('\n') +
		`\n</urlset>\n`;

	return new Response(body, { headers: { 'Content-Type': 'application/xml' } });
}
