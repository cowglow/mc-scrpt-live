<script lang="ts">
	import translations, { locale, setLocale } from "#stores/i18n-store";
	import SocialMedia from "#components/SocialMedia/Menu.svelte";
	import { footerYear } from "#lib/footer-year";

	$: description = $translations["footer.message"];
	$: subscribe = $translations["footer.subscribe"];
	$: subscribeGoogle = $translations["footer.subscribe.google"];
	$: rights = $translations["footer.rights"];
	$: currentLanguage = $translations["footer.language.current"];
	$: switchLanguage = $translations["footer.language.switch"];
	$: otherLocale = $locale === "de" ? ("en" as const) : ("de" as const);
</script>

<footer>
	<div id="footer-content">
		<SocialMedia />
		<p>{description}</p>
		<ul class="links">
			<li><a href="/impressum">Impressum</a></li>
			<li>
				<a rel="alternate" type="text/calendar" href="webcal://mc.scrpt.live/calendar.ics">
					{subscribe}
				</a>
			</li>
			<li>
				<a
					rel="alternate"
					type="text/calendar"
					href="https://calendar.google.com/calendar/r/settings/addbyurl?url=https%3A%2F%2Fmc.scrpt.live%2Fcalendar.ics"
					target="_blank"
				>
					{subscribeGoogle}
				</a>
			</li>
		</ul>
		<div class="bottom">
			<p>
				&copy; {footerYear()}
				<a class="inline-link" href="https://cowglow.com" rel="noreferrer nofollow" target="_blank"
					>COWGLOW</a
				>. {rights}
			</p>
			<button class="language-toggle" on:click={() => setLocale(otherLocale)}>
				<svg
					class="language-icon"
					aria-hidden="true"
					viewBox="0 0 24 24"
					fill="none"
					xmlns="http://www.w3.org/2000/svg"
				>
					<circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="1.5" />
					<path
						d="M12 2C9.5 5 8 8.5 8 12C8 15.5 9.5 19 12 22"
						stroke="currentColor"
						stroke-width="1.5"
					/>
					<path
						d="M12 2C14.5 5 16 8.5 16 12C16 15.5 14.5 19 12 22"
						stroke="currentColor"
						stroke-width="1.5"
					/>
					<path d="M2 12H22" stroke="currentColor" stroke-width="1.5" />
					<path d="M3.5 7.5H20.5" stroke="currentColor" stroke-width="1.5" />
					<path d="M3.5 16.5H20.5" stroke="currentColor" stroke-width="1.5" />
				</svg>
				<span>{currentLanguage}</span>
				<!-- Written in the other language, for visitors who can't read the current one -->
				<span class="switch" lang={otherLocale}>{switchLanguage}</span>
			</button>
		</div>
	</div>
</footer>

<style>
	footer {
		width: 100%;
		background-color: black;
		color: white;
		padding: var(--side-padding);
	}

	@media screen and (min-width: 700px) {
		footer {
			padding: 38px;
		}
	}

	/* One gap for all blocks keeps the spacing even */
	#footer-content {
		display: flex;
		flex-direction: column;
		gap: 2rem;
		width: 100%;
		max-width: 1080px;
		margin: 0 auto;
	}

	p,
	.links {
		margin: 0;
		padding: 0;
	}

	.links {
		list-style: none;
		line-height: 1.5;
	}

	.bottom {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 1rem;
	}

	.language-toggle {
		display: flex;
		align-items: center;
		gap: 0.4rem;
		min-height: 44px;
		/* Stays on the right when it wraps below the copyright line */
		margin-left: auto;
		padding: 0;
		background: none;
		border: none;
		color: inherit;
		font: inherit;
		cursor: pointer;
	}

	.language-toggle:hover {
		color: red;
	}

	.switch {
		text-decoration: underline;
	}

	.language-icon {
		width: 1em;
		height: 1em;
	}
</style>
