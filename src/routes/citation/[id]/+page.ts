import { error } from '@sveltejs/kit';
import { quotes, quoteById, authorById, workById, topicById } from '$lib/data';

// Enumerate every quote so each /citation/[id] is prerendered. Without this the
// pages are only reachable via client-side links, so they 404 on static hosting.
export function entries() {
	return quotes.map((q) => ({ id: String(q.id) }));
}

export function load({ params }) {
	const id = Number(params.id);
	const quote = quoteById(id);
	if (!quote) throw error(404, 'Citation introuvable');
	const author = authorById(quote.authorId);
	const work = quote.workId ? workById(quote.workId) : null;
	const topics = quote.topicIds.map((tid) => topicById(tid)).filter((t) => t != null);
	return { quote, author, work, topics };
}
