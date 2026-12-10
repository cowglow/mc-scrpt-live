import type { Preview } from "@storybook/sveltekit";
import { isLanguage, locale } from "$stores/i18n-store";
import Surface from "./Surface.svelte";
import "../static/styles.css";

const preview: Preview = {
	parameters: {
		layout: "centered",
		backgrounds: {
			options: {
				dark: { name: "Dark (events, videos, header, footer)", value: "#000000" },
				light: { name: "Light (page content)", value: "#ffffff" }
			}
		},
		controls: {
			matchers: {
				color: /(background|color)$/i,
				date: /Date$/i
			}
		},
		a11y: {
			test: "todo"
		}
	},
	globalTypes: {
		locale: {
			description: "Site language",
			toolbar: {
				title: "Language",
				icon: "globe",
				items: [
					{ value: "de", title: "Deutsch" },
					{ value: "en", title: "English" }
				],
				dynamicTitle: true
			}
		}
	},
	initialGlobals: {
		backgrounds: { value: "dark" },
		// German is the site's default, the language of the pre-rendered HTML
		locale: "de"
	},
	decorators: [
		(_, context) => {
			const background = context.globals.backgrounds;
			const value = typeof background === "object" ? background?.value : background;
			return { Component: Surface, props: { theme: value === "light" ? "light" : "dark" } };
		},
		(story, context) => {
			// Sets the store directly rather than calling setLocale, so a toolbar pick isn't saved to localStorage
			const lang = isLanguage(context.globals.locale) ? context.globals.locale : "de";
			locale.set(lang);
			document.documentElement.lang = lang;
			return story();
		}
	]
};

export default preview;
