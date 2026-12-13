import { statSync } from "node:fs";
import path from "node:path";

export const prerender = true;

// Sizes come from the files themselves, so they stay correct when a file is replaced.
// A missing file fails the build
function download(file: string) {
	return {
		href: `/downloads/${encodeURIComponent(file)}`,
		bytes: statSync(path.resolve("static/downloads", file)).size
	};
}

export function load() {
	return {
		pressKit: download("MC Scrpt EPK.zip"),
		videoGuide: download("Video Product Guide.pdf"),
		// Grouped by who recorded them
		soundPacks: [
			{
				artist: { name: "Salve Shamlic", url: "https://www.instagram.com/salveshamlic/" },
				packs: [
					{
						year: 2023,
						mix: "dry" as const,
						samples: 35,
						...download("DRY MC SCRPT - Vocal Sample Pack - 2023.zip")
					}
				]
			},
			{
				artist: { name: "ill.i.saw", url: "https://www.instagram.com/ill_i_saw/" },
				packs: [
					{
						year: 2022,
						mix: "dry" as const,
						samples: 42,
						...download("DRY MC SCRPT - Vocal Sample Pack - 2022.zip")
					},
					{
						year: 2022,
						mix: "wet" as const,
						samples: 50,
						...download("ILL.I.SAW WET MIX - Vocal Sample Pack - 2022.zip")
					}
				]
			}
		]
	};
}
