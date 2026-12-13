import type { Post } from "#lib/posts";

export const SITE_URL = "https://mc.scrpt.live";

export function escapeXml(value: string): string {
	return value
		.replace(/&/g, "&amp;")
		.replace(/</g, "&lt;")
		.replace(/>/g, "&gt;")
		.replace(/"/g, "&quot;");
}

// Feed readers show posts outside the site, so root-relative links and images need the domain
function absoluteUrls(html: string): string {
	return html.replace(/(\s(?:href|src)=")\/(?!\/)/g, `$1${SITE_URL}/`);
}

// Posts only have a date; noon UTC keeps that calendar day in European and American time zones
function pubDate(date: string): string {
	return new Date(`${date}T12:00:00Z`).toUTCString();
}

function createItem(post: Post): string {
	const url = escapeXml(`${SITE_URL}/journal/${post.slug}`);
	return [
		"<item>",
		`<title>${escapeXml(post.title)}</title>`,
		`<link>${url}</link>`,
		// Readers identify posts by this URL, so changing a published slug makes the post show up as new
		`<guid isPermaLink="true">${url}</guid>`,
		...(post.date ? [`<pubDate>${pubDate(post.date)}</pubDate>`] : []),
		...(post.summary ? [`<description>${escapeXml(post.summary)}</description>`] : []),
		`<content:encoded>${escapeXml(absoluteUrls(post.html))}</content:encoded>`,
		"</item>"
	].join("\n");
}

export function createRssContent(posts: Post[]): string {
	return [
		'<?xml version="1.0" encoding="UTF-8"?>',
		'<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:content="http://purl.org/rss/1.0/modules/content/">',
		"<channel>",
		"<title>MC SCRPT | Journal</title>",
		`<link>${SITE_URL}/journal</link>`,
		"<description>Journal of MC SCRPT, drum and bass MC</description>",
		"<language>en</language>",
		`<atom:link href="${SITE_URL}/journal/rss.xml" rel="self" type="application/rss+xml" />`,
		...posts.map(createItem),
		"</channel>",
		"</rss>",
		""
	].join("\n");
}
