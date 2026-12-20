/**
 * Turn a long markdown description into a clean meta description:
 * strips markdown, keeps the first paragraph, and trims to ~155 chars
 * at a sentence (or word) boundary.
 */
export function metaDescription(text: string | null | undefined, max = 155): string | undefined {
	if (!text) return undefined;
	const first = text
		.split(/\n\s*\n/)[0]!
		.replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
		.replace(/[*_`#>]+/g, '')
		.replace(/\s+/g, ' ')
		.trim();
	if (!first) return undefined;
	if (first.length <= max) return first;
	const cut = first.slice(0, max);
	const sentence = Math.max(cut.lastIndexOf('. '), cut.lastIndexOf(' — '));
	if (sentence > max * 0.5) return cut.slice(0, sentence).replace(/[\s.—,;:]+$/, '') + '.';
	return cut.slice(0, cut.lastIndexOf(' ')).replace(/[\s.—,;:]+$/, '') + '…';
}
