<script module>
	import { defineMeta } from "@storybook/svelte";
	import { expect, within } from "storybook/test";
	import { LANGUAGE_LOCALSTORAGE_KEY } from "#lib/constants";
	import { locale } from "#stores/i18n-store";
	import Footer from "./Footer.svelte";

	const { Story } = defineMeta({
		title: "Components/Layout/Footer",
		component: Footer,
		tags: ["autodocs"]
	});
</script>

<Story name="Default" />

<Story
	name="Switch Language"
	play={async ({ canvasElement, userEvent }) => {
		const toggle = within(canvasElement).getByRole("button");
		const stored = localStorage.getItem(LANGUAGE_LOCALSTORAGE_KEY);
		try {
			await expect(toggle).toHaveTextContent(/Deutsch\s+Switch to English/);
			await userEvent.click(toggle);
			await expect(toggle).toHaveTextContent(/English\s+Auf Deutsch umschalten/);
			await expect(document.documentElement).toHaveAttribute("lang", "en");
			await userEvent.click(toggle);
			await expect(toggle).toHaveTextContent(/Deutsch\s+Switch to English/);
		} finally {
			locale.set("de");
			document.documentElement.lang = "de";
			if (stored === null) localStorage.removeItem(LANGUAGE_LOCALSTORAGE_KEY);
			else localStorage.setItem(LANGUAGE_LOCALSTORAGE_KEY, stored);
		}
	}}
/>
