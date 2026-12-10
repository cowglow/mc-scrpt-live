<script module>
	import { defineMeta } from "@storybook/svelte";
	import Header from "./Header.svelte";

	const { Story } = defineMeta({
		title: "Components/Layout/Header",
		component: Header,
		tags: ["autodocs"]
	});
</script>

<Story name="Default" />
