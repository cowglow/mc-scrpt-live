<script lang="ts">
	import { onMount } from "svelte";
	import Header from "#components/Layout/Header.svelte";
	import Footer from "#components/Layout/Footer.svelte";
	import translations, { applyDocumentLanguage } from "#stores/i18n-store";

	onMount(() => {
		applyDocumentLanguage();

		if ("serviceWorker" in navigator) {
			navigator.serviceWorker.addEventListener("message", (e) => {
				if (e.data?.type === "SW_UPDATED") location.reload();
			});
		}
	});
</script>

<svelte:head>
	<link rel="stylesheet" href="/styles.css" type="text/css" />
	<link rel="icon" href="/favicon.ico" />
</svelte:head>

<a class="skip-link" href="#content">{$translations["nav.skip"]}</a>
<Header />
<main id="content" tabindex="-1">
	<slot />
</main>
<Footer />

<style>
	main {
		background-color: white;
	}

	main:focus {
		outline: none;
	}

	/* Visible only while focused, as the first stop for keyboard users */
	.skip-link {
		position: absolute;
		left: 0;
		top: 0;
		z-index: 101;
		padding: 0.5rem 1rem;
		background-color: black;
		color: white;
		transform: translateY(-110%);
	}

	.skip-link:focus {
		transform: none;
		outline: 2px solid white;
		outline-offset: -4px;
	}
</style>
