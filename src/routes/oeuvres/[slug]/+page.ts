import { error } from '@sveltejs/kit';
import { workBySlug, authorById, works, quotes } from '$lib/data';

export function load({ params }) {
	const work = workBySlug(params.slug);
	if (!work) throw error(404, 'Œuvre introuvable');
	const author = authorById(work.authorId);
	if (!author) throw error(500, 'Auteur introuvable pour cette œuvre');
	const workQuotes = quotes.filter((q) => q.workId === work.id);
	const withQuotes = new Set(quotes.map((q) => q.workId));
	const otherWorks = works.filter(
		(w) => w.authorId === author.id && w.id !== work.id && withQuotes.has(w.id)
	);
	return { work, author, quotes: workQuotes, otherWorks };
}
