<script lang="ts">
	import type { Snippet } from "svelte";
	import type { HTMLAnchorAttributes, HTMLButtonAttributes } from "svelte/elements";

	type Props = {
		/** The look, independent of the element: `link` is a red text link, `inline` an underlined one in the color of the text around it */
		variant?: "primary" | "secondary" | "link" | "inline";
		children: Snippet;
	} & (
		| ({ href: string } & Omit<HTMLAnchorAttributes, "class" | "href">)
		| ({ href?: undefined } & Omit<HTMLButtonAttributes, "class">)
	);

	// With an href it renders a link (goes somewhere), without one a button (does something)
	let { variant = "primary", href, children, ...rest }: Props = $props();

	const classes = {
		primary: "button",
		secondary: "button secondary",
		link: "text-link",
		inline: "inline-link"
	};
</script>

<svelte:element
	this={href === undefined ? "button" : "a"}
	{href}
	type={href === undefined ? "button" : undefined}
	{...rest}
	class={classes[variant]}
>
	{@render children()}
</svelte:element>
