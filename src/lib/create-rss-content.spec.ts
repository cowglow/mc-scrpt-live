import { describe, expect, test } from "vitest";
import { createRssContent } from "#lib/create-rss-content";
import { getPosts, type Post } from "#lib/posts";

const post: Post = {
	slug: "bass",
	title: 'Drum & "Bass" <3',
	date: "2026-11-06",
	summary: "Short & sweet",
	draft: false,
	html: '<p>Hi &amp; bye <a href="/download">a</a> <a href="https://example.com">b</a> <img src="/x.png"></p>'
};

function parse(posts: Post[]) {
	const doc = new DOMParser().parseFromString(createRssContent(posts), "application/xml");
	expect(doc.querySelector("parsererror")).toBeNull();
	return doc;
}

describe("createRssContent()", () => {
	test("escapes text and links each post by its permanent URL", () => {
		const item = parse([post]).querySelector("item")!;
		expect(item.querySelector("title")?.textContent).toBe(post.title);
		expect(item.querySelector("description")?.textContent).toBe(post.summary);
		expect(item.querySelector("link")?.textContent).toBe("https://mc.scrpt.live/journal/bass");
		expect(item.querySelector("guid")?.textContent).toBe("https://mc.scrpt.live/journal/bass");
		expect(item.querySelector("pubDate")?.textContent).toBe("Fri, 06 Nov 2026 12:00:00 GMT");
	});

	test("includes the full post and makes only root-relative URLs absolute", () => {
		const content = parse([post]).getElementsByTagName("content:encoded")[0].textContent;
		expect(content).toBe(
			'<p>Hi &amp; bye <a href="https://mc.scrpt.live/download">a</a> <a href="https://example.com">b</a> <img src="https://mc.scrpt.live/x.png"></p>'
		);
	});

	test("leaves out a missing date and summary", () => {
		const item = parse([{ ...post, date: "", summary: "" }]).querySelector("item")!;
		expect(item.querySelector("pubDate")).toBeNull();
		expect(item.querySelector("description")).toBeNull();
	});

	test("creates valid XML with an item and valid date for every published post", () => {
		const posts = getPosts();
		const doc = parse(posts);
		expect(doc.querySelectorAll("item")).toHaveLength(posts.length);
		for (const date of doc.querySelectorAll("pubDate")) {
			expect(date.textContent).not.toBe("Invalid Date");
		}
	});
});
