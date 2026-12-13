<script module>
	import { defineMeta } from "@storybook/svelte";
	import { expect } from "storybook/test";
	import Button from "./Button.svelte";

	const { Story } = defineMeta({
		title: "Components/Button",
		component: Button,
		// Sits in the white <main> on the site
		globals: { backgrounds: { value: "light" } },
		tags: ["autodocs"],
		argTypes: {
			variant: { control: "select", options: ["primary", "secondary", "link", "inline"] },
			href: { control: "text" }
		}
	});

	const style = (/** @type {Element} */ element) => {
		const { color, backgroundColor, borderWidth, padding, fontFamily, fontSize, lineHeight } =
			getComputedStyle(element);
		return { color, backgroundColor, borderWidth, padding, fontFamily, fontSize, lineHeight };
	};
</script>

<Story name="Primary" args={{ variant: "primary" }}>Reset all</Story>

<Story name="Secondary" args={{ variant: "secondary" }}>Reset consent banner</Story>

<Story
	name="Link That Looks Like a Button"
	args={{ variant: "primary", href: "/downloads/MC%20Scrpt%20EPK.zip", download: "" }}
	play={async ({ canvas }) => {
		await expect(canvas.getByRole("link")).toHaveClass("button");
	}}
>
	Download press kit
</Story>

<Story
	name="Button That Looks Like a Link"
	args={{ variant: "link" }}
	play={async ({ canvas }) => {
		await expect(canvas.getByRole("button")).toHaveClass("text-link");
	}}
>
	Reset stored event data
</Story>

<!-- For dark areas like the footer, where it takes the color of the text around it -->
<Story
	name="Inline"
	args={{ variant: "inline" }}
	globals={{ backgrounds: { value: "dark" } }}
	play={async ({ canvas }) => {
		const button = canvas.getByRole("button");
		await expect(getComputedStyle(button).color).toBe("rgb(255, 255, 255)");
	}}
>
	{#snippet template(args)}
		<p style="margin: 0; color: white">
			Deutsch <Button {...args}>Switch to English</Button>
		</p>
	{/snippet}
</Story>

<!-- Links on the left, buttons on the right: each pair has to look the same -->
<Story
	name="Links and Buttons Side by Side"
	play={async ({ canvas }) => {
		const links = canvas.getAllByRole("link");
		const buttons = canvas.getAllByRole("button");
		await expect(links).toHaveLength(3);
		for (const [index, link] of links.entries()) {
			await expect(style(buttons[index])).toEqual(style(link));
		}
	}}
>
	{#snippet template()}
		<div
			style="display: grid; grid-template-columns: auto auto; gap: 1rem 2rem; align-items: center; justify-items: start"
		>
			<Button variant="primary" href="#primary">Link, primary</Button>
			<Button variant="primary">Button, primary</Button>
			<Button variant="secondary" href="#secondary">Link, secondary</Button>
			<Button variant="secondary">Button, secondary</Button>
			<Button variant="link" href="#link">Link, text</Button>
			<Button variant="link">Button, text</Button>
		</div>
	{/snippet}
</Story>
