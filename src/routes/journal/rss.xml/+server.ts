import { createRssContent } from "#lib/create-rss-content";
import { getPosts } from "#lib/posts";

export const prerender = true;

export function GET() {
	return new Response(createRssContent(getPosts()), {
		headers: {
			"Content-Type": "application/rss+xml; charset=utf-8"
		}
	});
}
