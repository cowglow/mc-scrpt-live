<script lang="ts">
	import type { Post } from "$lib/posts";
	// Self-hosted, latin subset only (covers German umlauts), loaded on post pages only
	import "@fontsource/atkinson-hyperlegible/latin-400.css";
	import "@fontsource/atkinson-hyperlegible/latin-400-italic.css";
	import "@fontsource/atkinson-hyperlegible/latin-700.css";
	import "@fontsource/atkinson-hyperlegible/latin-700-italic.css";

	export let post: Pick<Post, "title" | "date" | "html">;
</script>

<article>
	<a class="text-link" href="/journal">&larr; Journal</a>
	<h1>{post.title}</h1>
	{#if post.date}<time datetime={post.date}>{post.date}</time>{/if}
	<div class="post-body">
		<!-- eslint-disable-next-line svelte/no-at-html-tags -- content is our own Markdown from src/posts -->
		{@html post.html}
	</div>
</article>

<style>
	/* 24px counts as large text in WCAG, where red on white (3.99:1) passes */
	.text-link {
		font-size: 1.25rem;
	}

	time {
		display: block;
		font-size: 0.85rem;
		opacity: 0.7;
		margin-bottom: var(--side-padding);
	}

	.post-body {
		font-family: "Atkinson Hyperlegible", sans-serif;
		/* Atkinson is much wider than Teko, so a smaller size reads at a similar scale */
		font-size: 1rem;
		line-height: 1.6;
		max-width: 70ch;
	}

	/* The global link style is white for the black sections; posts sit on white, so links use the text color */
	.post-body :global(a) {
		color: inherit;
	}

	.post-body :global(img) {
		max-width: 100%;
		height: auto;
	}
</style>
