export interface Page<T> {
	/** Page number, starting at 1 and kept within the available pages */
	currentPage: number;
	pageCount: number;
	hasPrevious: boolean;
	hasNext: boolean;
	items: T[];
}

/**
 * @param total Number of items overall, when `content` only holds the first of them
 */
export function paginateContent<T>(
	content: T[],
	page: number,
	maxPerPage: number,
	total = content.length
): Page<T> {
	const pageCount = Math.max(1, Math.ceil(total / maxPerPage));
	const currentPage = Math.min(Math.max(1, page), pageCount);
	const start = (currentPage - 1) * maxPerPage;

	return {
		currentPage,
		pageCount,
		hasPrevious: currentPage > 1,
		hasNext: currentPage < pageCount,
		items: content.slice(start, start + maxPerPage)
	};
}
