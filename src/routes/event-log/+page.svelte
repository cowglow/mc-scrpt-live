<script lang="ts">
	import LogList from "#components/EventLog/LogList.svelte";
	import SectionLabel from "#components/Layout/SectionLabel.svelte";
	import { getShowYear } from "#lib/show-year";
	import translations from "#stores/i18n-store";

	let { data } = $props();

	const yearRange = $derived(() => {
		const years = data.shows.map((s: { date: string }) => getShowYear(new Date(s.date)));
		const min = String(Math.min(...years) % 100);
		const max = String(Math.max(...years) % 100);
		return `[20${min} | 20${max}]`;
	});
</script>

<svelte:head>
	<title>MC.SCRPT.LIVE | Event Log</title>
</svelte:head>

<div class="wrapper">
	<h1 class="sr-only">{$translations["events.header.title"]}</h1>
	<div style="text-align: right">
		<SectionLabel title={yearRange()} level={2} />
	</div>
	<section class="events">
		<LogList data={data.shows} />
	</section>
</div>

<style>
	.wrapper {
		display: flex;
		flex-direction: column;
		width: 100%;
		max-width: 1080px;
		padding: 1rem var(--side-padding) var(--bottom-padding);
		margin: 0 auto;
	}

	.events {
		background-color: black;
		color: #ffffff;
		padding: 0 1px;
	}
</style>
