<script module>
	import { defineMeta } from "@storybook/svelte";
	import LogController from "./LogController.svelte";

	const { Story } = defineMeta({
		title: "Components/EventLog/LogController",
		component: LogController,
		tags: ["autodocs"],
		argTypes: {
			stepBackwardDisabled: { control: "boolean" },
			stepForwardDisabled: { control: "boolean" }
		}
	});
</script>

<Story
	name="First Page"
	args={{
		currentPage: 1,
		pageCount: 16,
		stepBackwardDisabled: true,
		stepForwardDisabled: false,
		stepBackward: () => {},
		stepForward: () => {}
	}}
/>

<Story
	name="Middle Page"
	args={{
		currentPage: 8,
		pageCount: 16,
		stepBackwardDisabled: false,
		stepForwardDisabled: false,
		stepBackward: () => {},
		stepForward: () => {}
	}}
/>

<Story
	name="Last Page"
	args={{
		currentPage: 16,
		pageCount: 16,
		stepBackwardDisabled: false,
		stepForwardDisabled: true,
		stepBackward: () => {},
		stepForward: () => {}
	}}
/>
