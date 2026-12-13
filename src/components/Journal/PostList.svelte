<script lang="ts">
	import type { PostSummary } from "#lib/posts";

	export let posts: PostSummary[] = [];
</script>

<h1>Journal</h1>
{#if posts.length === 0}
	<p>Nothing here yet.</p>
{:else}
	<ul>
		{#each posts as post (post.slug)}
			<li>
				<a class="text-link" href="/journal/{post.slug}">{post.title}</a>
				{#if post.date}<time datetime={post.date}>{post.date}</time>{/if}
				{#if post.summary}<p>{post.summary}</p>{/if}
			</li>
		{/each}
	</ul>
{/if}
<!-- Without the reload, the client router would treat rss.xml as a post slug and show a 404 -->
<a class="text-link" href="/journal/rss.xml" data-sveltekit-reload>RSS feed</a>

<style>
	ul {
		list-style: none;
		padding: 0;
	}

	li {
		margin-bottom: var(--side-padding);
	}

	time {
		display: block;
		font-size: 0.85rem;
		opacity: 0.7;
	}
</style>
