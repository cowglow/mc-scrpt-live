import { describe, expect, test } from "vitest";
import { paginateContent } from "#lib/paginate-content";

const numbers = (count: number) => Array.from({ length: count }, (_, i) => i + 1);

describe("paginateContent()", () => {
	test.each([1, 5, 6, 7, 12, 93])("shows each of %i items exactly once", (count) => {
		const content = numbers(count);
		const { pageCount } = paginateContent(content, 1, 6);
		const seen = numbers(pageCount).flatMap((page) => paginateContent(content, page, 6).items);
		expect(seen).toEqual(content);
	});

	test("ends on the last full page when the items divide evenly", () => {
		expect(paginateContent(numbers(12), 2, 6)).toEqual({
			currentPage: 2,
			pageCount: 2,
			hasPrevious: true,
			hasNext: false,
			items: [7, 8, 9, 10, 11, 12]
		});
	});

	test("counts pages from the total when only the first items are loaded", () => {
		const page = paginateContent(numbers(6), 1, 6, 93);
		expect(page.pageCount).toBe(16);
		expect(page.hasNext).toBe(true);
	});

	test("keeps the page number within range", () => {
		expect(paginateContent(numbers(7), 99, 6).currentPage).toBe(2);
		expect(paginateContent(numbers(7), 0, 6).currentPage).toBe(1);
	});

	test("handles an empty list", () => {
		expect(paginateContent([], 1, 6)).toEqual({
			currentPage: 1,
			pageCount: 1,
			hasPrevious: false,
			hasNext: false,
			items: []
		});
	});
});
