import { error } from '@sveltejs/kit';
import { topicBySlug, topicById, topics, quotes, authors, works } from '$lib/data';

export function load({ params }) {
	const topic = topicBySlug(params.slug);
	if (!topic) throw error(404, 'Sujet introuvable');
	const matching = quotes.filter((q) => q.topicIds.includes(topic.id));
	const parent = topic.parentId != null ? topicById(topic.parentId) : undefined;
	const children = topics.filter((t) => t.parentId === topic.id);
	const siblings = parent
		? topics.filter((t) => t.parentId === parent.id && t.id !== topic.id)
		: [];
	return { topic, matching, authors, works, parent, children, siblings };
}
