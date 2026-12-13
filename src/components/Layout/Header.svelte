<script lang="ts">
	import Branding from "#components/Branding.svelte";
	import NavBar from "#components/Navigation/NavBar.svelte";
	import { page } from "$app/state";

	// Derived from the route so the header already has its final height when SvelteKit scrolls to an
	// anchor. Resizing it in afterNavigate moved the sections after the scroll
	const clampHeader = $derived(page.url.pathname !== "/");
</script>

<header class={clampHeader ? "clipHeader" : ""}>
	{#if !clampHeader}
		<enhanced:img
			src="./mc-scrpt-background.png"
			alt=""
			class="header-background"
			sizes="(min-width: 1024px) 100vw, 150vw"
			fetchpriority="high"
		/>
	{/if}
	<div id="nav-bar-wrapper">
		<div id="nav-bar">
			<Branding pageTitle={!clampHeader} />
			<NavBar />
		</div>
	</div>
</header>

<style>
	:root {
		--floating-clamp: clamp(1.4rem, 50vw, 2.5rem);
	}

	header {
		width: 100%;
		height: calc(42vh);
		position: relative;
		display: flex;
		flex-direction: column;
		align-content: center;
		background-color: black;
		align-items: baseline;
	}

	.header-background {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		object-fit: cover;
		object-position: top;
	}

	.clipHeader {
		height: 90px; /* Adjust this value as needed */
	}

	#nav-bar-wrapper {
		background-color: rgba(0, 0, 0, 0.5);
		width: 100%;
		min-height: 90px;
		top: 0;
		left: 0;
		position: sticky;
		padding: 0.25rem;
		z-index: 100;
	}

	#nav-bar {
		width: 100%;
		height: 100%;
		max-width: 1080px;
		margin: 0 auto;
		color: white;
		padding: 0 var(--side-padding);
		display: flex;
		align-items: center;
		font-size: var(--floating-clamp);
		gap: 1rem;
	}

	@media only screen and (min-width: 600px) {
		header {
			height: calc(64vh);
		}
	}

	@media only screen and (min-width: 1024px) {
		header {
			height: calc(81vh);
		}

		.header-background {
			object-position: center;
		}
	}
</style>
