<script module lang="ts">
	import { defineMeta } from "@storybook/addon-svelte-csf";
	import { expect, within } from "storybook/test";
	import { marked } from "marked";
	import PostArticle from "./PostArticle.svelte";

	// Rendered with the same Markdown parser as src/lib/posts.ts
	const html = marked.parse(
		[
			"This year's **dotbass** was great. Grüße an alle, die dabei waren.",
			"",
			// Filler paragraphs, so the story shows how body copy reads at post length
			"Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
			"",
			"Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
			"",
			"## Shining the light on someone else",
			"",
			"- Booyaka",
			"- Monsters of Jungle",
			"",
			"> It's not a young man's sport; you just gotta have the energy for it.",
			"",
			"Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.",
			"",
			"Read more on [the festival site](https://example.com).",
			"",
			'![Crowd at the main stage](/favicon.png "Main stage")'
		].join("\n"),
		{ async: false }
	);

	const { Story } = defineMeta({
		title: "Components/Journal/PostArticle",
		component: PostArticle,
		// Sits in the white <main> on the site
		globals: { backgrounds: { value: "light" } },
		parameters: { layout: "padded" },
		tags: ["autodocs"]
	});
</script>

<Story
	name="Post"
	args={{ post: { title: 'When I "Dot", you say, "Bass"', date: "2026-11-06", html } }}
	play={async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		await expect(canvas.getByRole("link", { name: "← Journal" })).toHaveAttribute(
			"href",
			"/journal"
		);
		await expect(
			canvas.getByRole("heading", { level: 1, name: 'When I "Dot", you say, "Bass"' })
		).toBeInTheDocument();
		await expect(canvas.getByText("2026-11-06")).toHaveAttribute("datetime", "2026-11-06");
		// Markdown arrives as HTML and renders as markup, not escaped text
		await expect(
			canvas.getByRole("heading", { level: 2, name: "Shining the light on someone else" })
		).toBeInTheDocument();
		await expect(canvas.getByText("dotbass").tagName).toBe("STRONG");
		await expect(canvas.getByRole("img", { name: "Crowd at the main stage" })).toBeInTheDocument();
	}}
/>

<Story
	name="Without Date"
	args={{ post: { title: "Undated Draft", date: "", html: "<p>No date in the frontmatter.</p>" } }}
	play={async ({ canvasElement }) => {
		await expect(canvasElement.querySelector("time")).toBeNull();
	}}
/>
