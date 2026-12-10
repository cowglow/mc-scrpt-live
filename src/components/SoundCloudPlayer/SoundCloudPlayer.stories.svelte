<script module>
	import { defineMeta } from "@storybook/addon-svelte-csf";
	import SoundCloudPlayer from "./SoundCloudPlayer.svelte";

	const { Story } = defineMeta({
		title: "Components/SoundCloudPlayer/SoundCloudPlayer",
		component: SoundCloudPlayer,
		// Sits in the white <main> on the site
		globals: { backgrounds: { value: "light" } },
		tags: ["autodocs"]
	});
</script>

<Story name="Consent Required" />
