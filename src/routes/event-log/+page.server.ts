import previousShows from "#data/previous-shows.json";

export const prerender = true;

// A server load, so the list stays out of the JavaScript bundle, which the service worker downloads
// on every visit. The homepage loads the full list only when a visitor pages forward
export function load() {
	return { shows: previousShows };
}
