import { describe, expect, test } from "vitest";
import { formatFileSize } from "#lib/format-file-size";

describe("formatFileSize()", () => {
	test("shows one decimal below 10 MB, in the format of the language", () => {
		expect(formatFileSize(7_657_671, "en")).toBe("7.7 MB");
		expect(formatFileSize(7_657_671, "de")).toBe("7,7 MB");
	});

	test("rounds larger files to whole megabytes", () => {
		expect(formatFileSize(65_798_111, "en")).toBe("66 MB");
	});
});
