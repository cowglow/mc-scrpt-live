<script module>
	import { defineMeta } from "@storybook/svelte";
	import { expect } from "storybook/test";
	import LogEntry from "./LogEntry.svelte";

	const { Story } = defineMeta({
		title: "Components/EventLog/LogEntry",
		component: LogEntry,
		parameters: { layout: "fullscreen" },
		tags: ["autodocs"],
		argTypes: {
			name: { control: "text" },
			date: { control: "date" },
			venue: { control: "text" },
			link: { control: "text" }
		}
	});
</script>

<Story
	name="Known Venue"
	args={{
		name: "Sound Journey Vol. 3",
		date: new Date("2026-06-15T22:00:00"),
		venue: "Z-Bau",
		link: "https://facebook.com/events/123456789"
	}}
/>

<Story
	name="Unknown Venue"
	args={{
		name: "Open Air Session",
		date: new Date("2026-07-20T20:00:00"),
		venue: "Stadtpark Nürnberg",
		link: "https://facebook.com/events/987654321"
	}}
	play={async ({ canvasElement }) => {
		// The icon for phones and the text link for desktop, also when the venue isn't verified
		await expect(canvasElement.querySelectorAll("a.u-url")).toHaveLength(2);
	}}
/>

<Story
	name="Long Link"
	args={{
		name: "Sound Journey Vol. 3",
		date: new Date("2026-06-15T22:00:00"),
		venue: "Z-Bau",
		link: "https://www.a-very-long-venue-name.example/events/sound-journey-volume-three-summer-edition"
	}}
/>

<Story
	name="No Link"
	args={{
		name: "Club Night",
		date: new Date("2026-08-10T23:00:00"),
		venue: "Kofferfabrik",
		link: ""
	}}
/>
