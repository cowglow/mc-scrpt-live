import { error, redirect } from "@sveltejs/kit";
import { getPost, getPosts } from "#lib/posts";
import type { EntryGenerator, PageLoad } from "./$types";

export const prerender = true;

export const entries: EntryGenerator = () =>
	getPosts()
		.flatMap(({ slug, oldSlug }) => (oldSlug ? [slug, oldSlug] : [slug]))
		.map((slug) => ({ slug }));

export const load: PageLoad = ({ params }) => {
	// Prerendered as a small page that forwards to the current address
	const moved = getPosts().find(({ oldSlug }) => oldSlug === params.slug);
	if (moved) redirect(308, `/journal/${moved.slug}`);

	const post = getPost(params.slug);
	if (!post) error(404, "Not found");
	return { post };
};
