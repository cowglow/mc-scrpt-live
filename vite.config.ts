import devtoolsJson from "vite-plugin-devtools-json";
import { defineConfig } from "vitest/config";
import { sveltekit } from "@sveltejs/kit/vite";
import adapter from "@sveltejs/adapter-static";
import { vitePreprocess } from "@sveltejs/vite-plugin-svelte";
import { enhancedImages } from "@sveltejs/enhanced-img";
import path from "node:path";
import { storybookTest } from "@storybook/addon-vitest/vitest-plugin";
import { playwright } from "@vitest/browser-playwright";

export default defineConfig({
	plugins: [
		enhancedImages(),
		// SvelteKit 3 reads its configuration from here; svelte.config.js is no longer supported
		sveltekit({
			preprocess: vitePreprocess(),
			// Deprecated in SvelteKit 3 in favor of subpath imports, but still supported
			alias: {
				$components: "./src/components/*",
				$data: "./src/data/*",
				$lib: "./src/lib/*",
				$stores: "./src/stores/*"
			},
			adapter: adapter({
				pages: "build",
				assets: "build",
				fallback: undefined,
				precompress: false,
				strict: true
			}),
			prerender: {
				// /journal is intentionally not linked from the menu, so the crawler won't find it on its own
				entries: ["*", "/journal"],
				handleHttpError: ({ path, message }) => {
					if (path.startsWith("/storybook")) return;
					throw new Error(message);
				}
			}
		}),
		devtoolsJson()
	],
	optimizeDeps: {
		include: ["storybook/test"]
	},
	test: {
		environment: "jsdom",
		projects: [
			{
				extends: true,
				test: {
					name: "unit",
					include: ["src/**/*.spec.{js,ts}"]
				}
			},
			{
				extends: true,
				plugins: [storybookTest({ configDir: path.join(import.meta.dirname, ".storybook") })],
				test: {
					name: "storybook",
					browser: {
						enabled: true,
						headless: true,
						// Run as a visitor outside Germany so stories can verify event dates use German time
						provider: playwright({
							contextOptions: { locale: "en-US", timezoneId: "America/New_York" }
						}),
						instances: [{ browser: "firefox" }]
					},
					setupFiles: []
				}
			}
		]
	}
});
