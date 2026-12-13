import { describe, expect, test } from "vitest";
import { getPost, getPosts, parseFrontmatter } from "#lib/posts";

describe("parseFrontmatter()", () => {
	test("splits frontmatter from the body", () => {
		const { meta, body } = parseFrontmatter(
			"---\ntitle: Hello\ndate: 2026-11-06\n---\n\nBody text"
		);
		expect(meta).toEqual({ title: "Hello", date: "2026-11-06" });
		expect(body).toBe("\nBody text");
	});

	test("returns the whole file as body when there is no frontmatter", () => {
		expect(parseFrontmatter("Just text")).toEqual({ meta: {}, body: "Just text" });
	});

	test("handles Windows line endings", () => {
		expect(parseFrontmatter("---\r\ntitle: Hello\r\n---\r\nBody").meta).toEqual({ title: "Hello" });
	});

	test("unwraps values fully enclosed in matching quotes", () => {
		const { meta } = parseFrontmatter("---\na: \"double\"\nb: 'single'\n---\n");
		expect(meta).toEqual({ a: "double", b: "single" });
	});

	test("keeps quotes that do not wrap the whole value", () => {
		const { meta } = parseFrontmatter('---\ntitle: When I "Dot", you say, "Bass"\n---\n');
		expect(meta.title).toBe('When I "Dot", you say, "Bass"');
	});

	test("keeps colons after the first one in the value", () => {
		expect(parseFrontmatter("---\ntitle: Part 1: Intro\n---\n").meta.title).toBe("Part 1: Intro");
	});

	test("skips lines without a colon", () => {
		expect(parseFrontmatter("---\ntitle: Hi\nnot a pair\n---\n").meta).toEqual({ title: "Hi" });
	});
});

describe("getPosts()", () => {
	const posts = getPosts();

	test("returns published posts newest first", () => {
		expect(posts.length).toBeGreaterThan(0);
		const dates = posts.map((post) => post.date);
		expect(dates).toEqual([...dates].sort().reverse());
		expect(posts.every((post) => !post.draft)).toBe(true);
	});

	test("gives every post a unique slug, a title and rendered HTML", () => {
		expect(new Set(posts.map((post) => post.slug)).size).toBe(posts.length);
		for (const post of posts) {
			expect(post.title).not.toBe("");
			expect(post.html).toMatch(/<p>/);
		}
	});

	test("uses the date-based file name as the URL", () => {
		for (const post of posts) {
			expect(post.slug.startsWith(post.date)).toBe(true);
		}
	});

	test("getPost() finds a post by slug and returns undefined otherwise", () => {
		expect(getPost(posts[0].slug)).toEqual(posts[0]);
		expect(getPost("does-not-exist")).toBeUndefined();
	});
});
