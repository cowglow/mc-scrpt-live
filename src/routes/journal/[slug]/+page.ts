import { error } from "@sveltejs/kit";
import { getPost, getPosts } from "$lib/posts";
import type { EntryGenerator, PageLoad } from "./$types";

export const prerender = true;

export const entries: EntryGenerator = () => getPosts().map(({ slug }) => ({ slug }));

export const load: PageLoad = ({ params }) => {
	const post = getPost(params.slug);
	if (!post) error(404, "Not found");
	return { post };
};
