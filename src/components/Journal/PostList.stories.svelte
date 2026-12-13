<script module lang="ts">
	import { defineMeta } from "@storybook/svelte";
	import { expect, within } from "storybook/test";
	import PostList from "./PostList.svelte";

	const { Story } = defineMeta({
		title: "Components/Journal/PostList",
		component: PostList,
		// Sits in the white <main> on the site
		globals: { backgrounds: { value: "light" } },
		parameters: { layout: "padded" },
		tags: ["autodocs"]
	});
</script>

<Story
	name="Posts"
	args={{
		posts: [
			{
				slug: "dotbass-2026",
				title: 'When I "Dot", you say, "Bass"',
				date: "2026-11-06",
				summary: "My experience at the dotbass festival"
			},
			{
				slug: "2026-10-14",
				title: "Back in Nürnberg",
				date: "2026-10-14",
				summary: "Notes from the road"
			}
		]
	}}
	play={async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		await expect(canvas.getByRole("heading", { level: 1, name: "Journal" })).toBeInTheDocument();
		await expect(canvas.getAllByRole("listitem")).toHaveLength(2);
		await expect(
			canvas.getByRole("link", { name: 'When I "Dot", you say, "Bass"' })
		).toHaveAttribute("href", "/journal/dotbass-2026");
		await expect(canvas.getByText("2026-11-06")).toHaveAttribute("datetime", "2026-11-06");
		const feed = canvas.getByRole("link", { name: "RSS feed" });
		await expect(feed).toHaveAttribute("href", "/journal/rss.xml");
		await expect(feed).toHaveAttribute("data-sveltekit-reload");
	}}
/>

<Story
	name="Without Date or Summary"
	args={{ posts: [{ slug: "untitled", title: "untitled", date: "", summary: "" }] }}
	play={async ({ canvasElement }) => {
		const item = within(canvasElement).getByRole("listitem");
		await expect(item.querySelector("time")).toBeNull();
		await expect(item.querySelector("p")).toBeNull();
	}}
/>

<Story
	name="Empty"
	args={{ posts: [] }}
	play={async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		await expect(canvas.getByText("Nothing here yet.")).toBeInTheDocument();
		await expect(canvas.queryByRole("list")).toBeNull();
	}}
/>
