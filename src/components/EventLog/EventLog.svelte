<script lang="ts">
	import LogController from "./LogController.svelte";
	import NextEventBanner from "./NextEventBanner.svelte";
	import {
		EVENT_CONTENT_DEFAULT_PAGE,
		EVENT_CONTENT_MAX_PER_PAGE,
		EVENT_LOCALSTORAGE_KEY,
		JSON_PATH
	} from "#lib/constants";
	import { dataLoader } from "#lib/data-loader";
	import { paginateContent } from "#lib/paginate-content";
	import translations from "#stores/i18n-store";
	import { validUpcomingShows } from "#lib/valid-upcoming-shows";
	import { innerWidth } from "svelte/reactivity/window";
	import LogEntry from "#components/EventLog/LogEntry.svelte";
	import type { EventShow } from "../../app";

	interface Props {
		upcomingShows?: EventShow[];
		/** The most recent shows, enough for the first page */
		previousShows?: EventShow[];
		/** Number of previous shows overall; the rest is loaded when paging forward */
		previousShowsTotal?: number;
	}

	let {
		upcomingShows = [],
		previousShows = [],
		previousShowsTotal = previousShows.length
	}: Props = $props();

	let allShows = $state.raw<EventShow[] | null>(null);
	let page = $state(EVENT_CONTENT_DEFAULT_PAGE);
	let isLoading = $state(false);
	let loadFailed = $state(false);

	const log = $derived(
		paginateContent(
			allShows ?? previousShows,
			page,
			EVENT_CONTENT_MAX_PER_PAGE,
			allShows?.length ?? previousShowsTotal
		)
	);
	const hasUpcomingShows = $derived(validUpcomingShows(upcomingShows));

	// The cached list is outdated once a sync has added shows
	function matchesThisPage(shows: EventShow[]) {
		return shows.length === previousShowsTotal && shows[0]?.date === previousShows[0]?.date;
	}

	function stepBackward() {
		page = log.currentPage - 1;
	}

	async function stepForward() {
		if (isLoading) return;
		if (!allShows && previousShows.length < previousShowsTotal) {
			isLoading = true;
			const shows = await dataLoader<EventShow[]>(
				JSON_PATH,
				EVENT_LOCALSTORAGE_KEY,
				undefined,
				matchesThisPage
			);
			isLoading = false;
			loadFailed = !shows;
			if (!shows) return;
			allShows = shows;
		}
		page = log.currentPage + 1;
	}
</script>

{#if hasUpcomingShows}
	<NextEventBanner data={upcomingShows} screenWidth={innerWidth.current} />
{/if}
<div class="wrapper">
	<h2 class="p-name">{$translations["events.header.title"]}</h2>
	<p class="event-log-description">{$translations["events.header.description"]}</p>
	{#if log.items.length > 0}
		<!-- Keeps the height of a full page, so the buttons stay in place on a shorter last page -->
		<div
			class="event-log h-feed"
			style:min-height={log.pageCount > 1 ? `${EVENT_CONTENT_MAX_PER_PAGE * 5}em` : undefined}
		>
			{#each log.items as event (event.date)}
				<LogEntry {...event} />
			{/each}
		</div>
	{:else}
		<p>{$translations["events.noEvents"]}</p>
	{/if}
	{#if log.pageCount > 1}
		<LogController
			currentPage={log.currentPage}
			pageCount={log.pageCount}
			stepBackwardDisabled={!log.hasPrevious}
			stepForwardDisabled={!log.hasNext}
			{stepForward}
			{stepBackward}
		/>
	{/if}
	<p class="load-error" role="alert">{loadFailed ? $translations["events.loadError"] : ""}</p>
	<a class="all-events-link" href="/event-log">{$translations["events.all.cta"]}</a>
</div>

<style>
	.wrapper {
		display: flex;
		flex-direction: column;
		width: 100%;
		max-width: 1080px;
		padding: 0 var(--side-padding) var(--bottom-padding);
		margin: 0 auto;
	}

	h2 {
		font-family: var(--font-heading), sans-serif;
		font-size: 2.4rem;
		text-align: left;
		margin: var(--side-padding) 0 0;
		padding: 0 var(--side-padding);
	}

	.event-log-description {
		font-size: 1.2rem;
		font-style: normal;
		font-weight: normal;
		text-align: left;
		padding: 0 var(--side-padding);
	}

	.load-error {
		margin: 0;
		text-align: center;
		font-size: 1.2rem;
	}

	.all-events-link {
		display: block;
		text-align: center;
		padding: var(--side-padding);
		font-size: 1.2rem;
	}

	@media screen and (min-width: 700px) {
		h2 {
			text-align: center;
			padding: 0;
		}

		.event-log-description {
			font-size: 1.8rem;
			text-align: center;
			padding: 0;
		}

		.all-events-link {
			font-size: 1.5rem;
		}
	}
</style>
