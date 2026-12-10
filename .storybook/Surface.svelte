<script lang="ts">
	import type { Snippet } from "svelte";

	// Sets the text color the site gives each section, to match the active background.
	// Black sections (events, videos, header, footer) use white text; the white <main> uses black text.
	let { theme = "dark", children }: { theme?: "dark" | "light"; children?: Snippet } = $props();
</script>

<div class="surface {theme}">
	{@render children?.()}
</div>

<style>
	.surface {
		display: contents;
	}

	.dark {
		color: #ffffff;
	}

	.light {
		color: #000000;
	}
</style>
