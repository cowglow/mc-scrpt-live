export function formatFileSize(bytes: number, locale: string): string {
	const megabytes = bytes / 1_000_000;
	// Below 10 MB one decimal is useful, above it's noise
	const maximumFractionDigits = megabytes < 10 ? 1 : 0;
	return `${megabytes.toLocaleString(locale, { maximumFractionDigits })} MB`;
}
