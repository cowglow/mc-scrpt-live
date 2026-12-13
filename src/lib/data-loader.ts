const ONE_WEEK = 7 * 24 * 60 * 60 * 1000;

function readCache<T>(storageKey: string, expirationTime: number): T | undefined {
	try {
		const lastUpdate = localStorage.getItem(`${storageKey}_LAST_UPDATE`);
		if (!lastUpdate || Date.now() - Number(lastUpdate) >= expirationTime) return undefined;
		const cachedData = localStorage.getItem(storageKey);
		return cachedData ? JSON.parse(cachedData) : undefined;
	} catch {
		// Storage can be blocked or hold broken data; fetch instead
		return undefined;
	}
}

function writeCache(storageKey: string, data: unknown) {
	try {
		localStorage.setItem(storageKey, JSON.stringify(data));
		localStorage.setItem(`${storageKey}_LAST_UPDATE`, Date.now().toString());
	} catch {
		// Without storage the data is fetched again next time
	}
}

/**
 * Loads JSON through a localStorage cache. Returns undefined when it can't be loaded.
 *
 * @param isCurrent Rejects cached data that is outdated although it hasn't expired yet
 */
export async function dataLoader<T>(
	url: string,
	storageKey: string,
	expirationTime: number = ONE_WEEK,
	isCurrent: (cached: T) => boolean = () => true
): Promise<T | undefined> {
	const cached = readCache<T>(storageKey, expirationTime);
	if (cached !== undefined && isCurrent(cached)) return cached;

	try {
		// Checks with the server, so an old copy in the HTTP cache isn't stored for another week
		const response = await fetch(url, { cache: "no-cache" });
		if (!response.ok) throw new Error(`Loading ${url} failed: ${response.status}`);
		const json: T = await response.json();
		writeCache(storageKey, json);
		return json;
	} catch (err: unknown) {
		console.log(err);
	}
}
