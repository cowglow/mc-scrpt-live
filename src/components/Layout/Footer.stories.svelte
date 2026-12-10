<script module>
	import { defineMeta } from "@storybook/svelte";
	import Footer from "./Footer.svelte";

	const { Story } = defineMeta({
		title: "Components/Layout/Footer",
		component: Footer,
		tags: ["autodocs"]
	});
</script>

<Story name="Default" />
