<script lang="ts">
	import PostList from "#components/Journal/PostList.svelte";
	import type { PageData } from "./$types";

	export let data: PageData;
</script>

<svelte:head>
	<title>MC.SCRPT.LIVE | Journal</title>
	<meta name="robots" content="noindex, nofollow" />
	<link
		rel="alternate"
		type="application/rss+xml"
		title="MC SCRPT | Journal"
		href="/journal/rss.xml"
	/>
</svelte:head>

<div class="page-wrapper">
	<PostList posts={data.posts} />
</div>
