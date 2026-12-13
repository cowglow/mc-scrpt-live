<script module lang="ts">
	import { defineMeta } from "@storybook/svelte";
	import { expect, within } from "storybook/test";
	import { EVENT_LOCALSTORAGE_KEY, EVENT_LOG_LAST_UPDATE_KEY } from "#lib/constants";
	import EventLog from "./EventLog.svelte";

	const upcoming = [
		{
			name: "Sound Journey Vol. 4",
			date: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString(),
			venue: "Z-Bau",
			link: "https://facebook.com/events/123456789"
		},
		{
			name: "Open Air Festival",
			date: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000).toISOString(),
			venue: "Stadtpark Nürnberg",
			link: "https://facebook.com/events/987654321"
		}
	];

	const previous = [
		{
			name: "Monsters of Jungle feat. Jam Thieves",
			date: "2026-04-15T20:00:00.000Z",
			venue: "Z-Bau",
			link: "https://facebook.com/events/111222333"
		},
		{
			name: "DubWorXx feat. Kara",
			date: "2026-03-20T21:00:00.000Z",
			venue: "Roter Salon",
			link: "https://facebook.com/events/444555666"
		},
		{
			name: "Booyaka - Jungle & Drum and Bass",
			date: "2026-02-10T21:00:00.000Z",
			venue: "Kofferfabrik",
			link: ""
		}
	];

	const many = Array.from({ length: 8 }, (_, i) => ({
		name: `Show ${8 - i}`,
		date: `2026-0${8 - i}-10T20:00:00.000Z`,
		venue: "Z-Bau",
		link: ""
	}));

	function clearCache() {
		localStorage.removeItem(EVENT_LOCALSTORAGE_KEY);
		localStorage.removeItem(EVENT_LOG_LAST_UPDATE_KEY);
	}

	const names = (root: HTMLElement) =>
		[...root.querySelectorAll(".event-name .p-name")].map((el) => el.textContent);

	const { Story } = defineMeta({
		title: "Components/EventLog/EventLog",
		component: EventLog,
		tags: ["autodocs"],
		parameters: { layout: "fullscreen" }
	});
</script>

<Story name="With Upcoming Shows" args={{ upcomingShows: upcoming, previousShows: previous }} />

<Story name="No Upcoming Shows" args={{ upcomingShows: [], previousShows: previous }} />

<Story name="Empty" args={{ upcomingShows: [], previousShows: [] }} />

<Story
	name="Paginated"
	args={{ previousShows: many.slice(0, 6), previousShowsTotal: 8 }}
	play={async ({ canvasElement, userEvent }) => {
		const canvas = within(canvasElement);
		const previous = canvas.getByRole("button", { name: "Vorherige Seite" });
		const next = canvas.getByRole("button", { name: "Nächste Seite" });

		// A list cached before the newest show was synced must not be used
		clearCache();
		localStorage.setItem(EVENT_LOCALSTORAGE_KEY, JSON.stringify(many.slice(1)));
		localStorage.setItem(EVENT_LOG_LAST_UPDATE_KEY, String(Date.now()));
		const originalFetch = window.fetch;
		window.fetch = async () => Response.json(many);
		try {
			await expect(canvas.getByRole("status")).toHaveTextContent("Seite 1 von 2");
			await expect(previous).toBeDisabled();

			await userEvent.click(next);
			await expect(await canvas.findByText("Seite 2 von 2")).toBeInTheDocument();
			// Only the remaining shows, without repeating any from page 1
			await expect(names(canvasElement)).toEqual(["Show 2", "Show 1"]);
			await expect(next).toBeDisabled();

			await userEvent.click(previous);
			await expect(names(canvasElement)).toEqual(many.slice(0, 6).map(({ name }) => name));
		} finally {
			window.fetch = originalFetch;
			clearCache();
		}
	}}
/>

<Story
	name="Loading Fails"
	args={{ previousShows: many.slice(0, 6), previousShowsTotal: 8 }}
	play={async ({ canvasElement, userEvent }) => {
		const canvas = within(canvasElement);
		clearCache();
		const originalFetch = window.fetch;
		window.fetch = async () => new Response("", { status: 500 });
		try {
			await userEvent.click(canvas.getByRole("button", { name: "Nächste Seite" }));
			await expect(await canvas.findByText(/konnten nicht geladen werden/)).toBeInTheDocument();
			// Stays on the first page, and the button still works for another try
			await expect(canvas.getByRole("status")).toHaveTextContent("Seite 1 von 2");
			await expect(names(canvasElement)).toHaveLength(6);
			await expect(canvas.getByRole("button", { name: "Nächste Seite" })).toBeEnabled();
		} finally {
			window.fetch = originalFetch;
		}
	}}
/>
