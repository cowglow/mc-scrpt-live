import previousShows from "#data/previous-shows.json";
import previousShowsTrimmed from "#data/previous-shows-trimmed.json";
import upcomingShows from "#data/upcoming-shows.json";

export const prerender = true;

// A server load, so the full list is only counted at build time and not shipped with the homepage
export const load = async () => {
	return {
		upcomingShows,
		previousShows: previousShowsTrimmed,
		previousShowsTotal: previousShows.length
	};
};
