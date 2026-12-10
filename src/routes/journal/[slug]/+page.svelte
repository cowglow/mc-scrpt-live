<script lang="ts">
	import PostArticle from "$components/Journal/PostArticle.svelte";
	import type { PageData } from "./$types";

	export let data: PageData;
	$: post = data.post;
</script>

<svelte:head>
	<title>MC.SCRPT.LIVE | {post.title}</title>
	<meta name="robots" content="noindex, nofollow" />
</svelte:head>

<div class="page-wrapper">
	<PostArticle {post} />
</div>
