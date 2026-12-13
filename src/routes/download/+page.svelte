<script lang="ts">
	import { formatFileSize } from "#lib/format-file-size";
	import translations, { locale } from "#stores/i18n-store";

	const CANVA_EMBED = "https://www.canva.com/design/DAHEywanYKM/0xlwWiGOuucgUulcHJfwfw/view?embed";
	const CANVA_LINK = "https://www.canva.com/design/DAHEywanYKM/0xlwWiGOuucgUulcHJfwfw/view";

	const releases = [
		{
			title: "Kontrolfreek",
			artist: { name: "ill.i.saw", url: "https://www.instagram.com/ill_i_saw/" },
			platform: { name: "SoundCloud", url: "https://on.soundcloud.com/g5gtswzcyiafsAmt5" }
		},
		{
			title: "Can't Let Go",
			artist: { name: "Al Gee", url: "https://www.instagram.com/al_gee_dnb/" },
			platform: {
				name: "Liquid Brilliants",
				url: "https://liquidbrilliants.bandcamp.com/album/cant-let-go"
			}
		}
	];

	let { data } = $props();

	const t = $derived($translations);

	let dialog = $state<HTMLDialogElement | null>(null);
	let presentationLoaded = $state(false);

	function openPresentation() {
		dialog?.showModal();
	}

	function onDialogClose() {
		presentationLoaded = false;
	}
</script>

<svelte:head>
	<title>MC.SCRPT.LIVE | Downloads</title>
</svelte:head>

{#snippet external(link: { name: string; url: string })}
	<a class="text-link" href={link.url} rel="noreferrer nofollow" target="_blank">{link.name}</a>
{/snippet}

<div id="download" class="page-wrapper">
	<h1>Downloads</h1>

	<section>
		<h2>{t["download.pressKit.title"]}</h2>
		<div class="prose">
			<p>{t["download.pressKit.bio.background"]}</p>
			<p>{t["download.pressKit.bio.live"]}</p>
		</div>
		<div class="actions">
			<a class="button no-underline" href={data.pressKit.href} download>
				{t["download.pressKit.cta"]}
			</a>
			<button class="button secondary" onclick={openPresentation}>
				{t["download.presentation.open"]}
			</button>
		</div>
		<p class="details">
			{t["download.pressKit.contents"]} · ZIP · {formatFileSize(data.pressKit.bytes, $locale)}
		</p>
	</section>

	<section>
		<h2>{t["download.soundPacks.title"]}</h2>
		<p>{t["download.soundPacks.intro"]}</p>
		<ul class="packs">
			{#each data.soundPacks as pack (pack.href)}
				{@const title = `${pack.year} ${pack.mix === "dry" ? "Dry Mix" : "Wet Mix"}`}
				<li class="pack">
					<h3>{title}</h3>
					<p>{t[`download.soundPacks.${pack.mix}`]}</p>
					<p>{t["download.soundPacks.recordedBy"]} {@render external(pack.artist)}</p>
					<p class="details">
						{pack.samples} WAV · ZIP · {formatFileSize(pack.bytes, $locale)}
					</p>
					<a
						class="button no-underline"
						href={pack.href}
						download
						aria-label="{t['download.soundPacks.cta']}: {title}"
					>
						{t["download.soundPacks.cta"]}
					</a>
				</li>
			{/each}
		</ul>
		<p class="prose">{t["download.soundPacks.credit"]}</p>
	</section>

	<section>
		<h2>{t["download.diy.title"]}</h2>
		<p>
			<a class="text-link" href={data.videoGuide.href} target="_blank"
				>{t["download.diy.videoProduct"]}</a
			>
			<span class="details">PDF · {formatFileSize(data.videoGuide.bytes, $locale)}</span>
		</p>
	</section>

	<section>
		<h2>{t["download.releases.title"]}</h2>
		<ul class="releases">
			{#each releases as release (release.title)}
				<li>
					<strong>{release.title}</strong>
					{t["download.releases.by"]}
					{@render external(release.artist)}. {t["download.releases.listen"]}
					{@render external(release.platform)}
				</li>
			{/each}
		</ul>
	</section>
</div>

<dialog bind:this={dialog} aria-label={t["download.presentation.title"]} onclose={onDialogClose}>
	<div class="dialog-header">
		<form method="dialog">
			<button class="close-btn" aria-label={t["download.presentation.close"]}>✕</button>
		</form>
	</div>
	{#if presentationLoaded}
		<div class="embed-wrapper">
			<iframe
				src={CANVA_EMBED}
				title="MC SCRPT {t['download.presentation.title']}"
				allowfullscreen
				allow="fullscreen"
			></iframe>
		</div>
	{:else}
		<div class="consent-notice">
			<p>{t["download.presentation.notice"]}</p>
			<div class="actions">
				<button class="button" onclick={() => (presentationLoaded = true)}>
					{t["download.presentation.load"]}
				</button>
				<a class="text-link" href={CANVA_LINK} target="_blank" rel="noreferrer nofollow"
					>{t["download.presentation.external"]}</a
				>
			</div>
		</div>
	{/if}
</dialog>

<style>
	section {
		margin-top: 2rem;
	}

	h2,
	h3,
	p {
		margin: 0;
	}

	/* No single word on the last line; browsers without `pretty` even out the lines instead */
	p {
		text-wrap: balance;
		text-wrap: pretty;
	}

	h2 {
		margin-bottom: 0.75rem;
	}

	.prose {
		max-width: 65ch;
		line-height: 1.4;
	}

	.prose p + p {
		margin-top: 0.75rem;
	}

	.details {
		color: #595959;
	}

	.actions {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.75rem;
		margin: 1.25rem 0 0.5rem;
	}

	.button {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		min-height: 44px;
		padding: 0.25rem 1.25rem;
		border: 2px solid var(--secondary);
		background-color: var(--secondary);
		color: white;
		font: inherit;
		font-size: 1.25rem;
		text-align: center;
		cursor: pointer;
	}

	.button:hover {
		border-color: black;
		background-color: black;
		color: white;
	}

	.button.secondary {
		background-color: transparent;
		color: var(--secondary);
	}

	.button.secondary:hover {
		background-color: black;
		color: white;
	}

	.button:focus-visible {
		outline: 3px solid black;
		outline-offset: 2px;
	}

	dialog .button:hover,
	dialog .button:focus-visible {
		border-color: white;
		outline-color: white;
	}

	.packs {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr));
		gap: 1rem;
		margin: 1rem 0;
		padding: 0;
		list-style: none;
	}

	.pack {
		display: flex;
		flex-direction: column;
		gap: 0.25rem;
		padding: 1rem;
		border: 2px solid black;
	}

	/* Lines the buttons up at the bottom when a description takes more lines */
	.pack .button {
		margin-top: auto;
	}

	.pack .details {
		margin-bottom: 0.75rem;
	}

	.releases {
		margin: 0;
		padding: 0;
		list-style: none;
		line-height: 1.6;
	}

	dialog {
		width: min(90vw, 960px);
		max-height: 90vh;
		background: black;
		color: white;
		border: thin solid white;
		padding: 0;
	}

	dialog::backdrop {
		background: rgba(0, 0, 0, 0.85);
	}

	.dialog-header {
		display: flex;
		justify-content: flex-end;
		padding: 0.5rem;
	}

	.close-btn {
		background: none;
		border: none;
		color: white;
		font-size: 1.5rem;
		cursor: pointer;
		line-height: 1;
		padding: 0.25rem 0.5rem;
	}

	.close-btn:hover {
		color: red;
	}

	.consent-notice {
		padding: 1.5rem 2rem 2rem;
		display: flex;
		flex-direction: column;
		gap: 1rem;
	}

	.consent-notice p {
		margin: 0;
	}

	.embed-wrapper {
		position: relative;
		width: 100%;
		aspect-ratio: 16 / 9;
	}

	.embed-wrapper iframe {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		border: none;
	}
</style>
