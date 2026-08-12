<script lang="ts">
	import Icon from './Icon.svelte';
</script>

<div class="container">
	<a href="/">
		<p>Emma Xing</p>
	</a>

	<nav class="logos" aria-label="Site and social links">
		<a href="/writing" title="Writing"><Icon name="notebook" label="Writing" /></a>
		<!--
			<a href="/media" title="Media"><Icon name="books" label="Media" /></a>
		-->
		<span class="sep" aria-hidden="true"></span>

		<a
			href="https://www.linkedin.com/in/emmaxing/"
			target="_blank"
			rel="noopener noreferrer"
			title="LinkedIn"
		>
			<Icon name="linkedin" label="LinkedIn" />
		</a>
		<a href="https://github.com/emma-x1" target="_blank" rel="noopener noreferrer" title="GitHub">
			<Icon name="github" label="GitHub" />
		</a>
		<a href="https://x.com/emm4x3" target="_blank" rel="noopener noreferrer" title="X">
			<Icon name="x" label="X" />
		</a>
	</nav>

	<div class="watering">
		<a
			href="https://cs.uwatering.com/#emma-x1.github.io/?nav=prev"
			aria-label="Previous site in webring">←</a
		>
		<a
			href="https://cs.uwatering.com/#emma-x1.github.io/"
			target="_blank"
			rel="noopener noreferrer"
		>
			<img src="https://cs.uwatering.com/icon.black.svg" alt="CS Webring" />
		</a>
		<a
			href="https://cs.uwatering.com/#emma-x1.github.io/?nav=next"
			aria-label="Next site in webring">→</a
		>
	</div>
</div>

<style>
	a {
		color: inherit;
		text-decoration: none;
	}

	.container {
		display: flex;
		justify-content: center;
		align-items: center;
		flex-direction: column;
		position: relative;
	}

	/* was `display: inline`, which silently dropped the gap */
	.logos {
		margin: 0.75rem 0;
		display: flex;
		align-items: center;
		gap: 1.1rem;
	}

	.logos a {
		opacity: 0.65;
		transition: opacity 0.15s ease;
	}

	.logos a:hover,
	.logos a:focus-visible {
		opacity: 1;
	}

	.sep {
		width: 1px;
		height: 0.9rem;
		background: currentColor;
		opacity: 0.2;
	}

	.watering {
		margin: 0.5rem;
		display: flex;
		align-items: center;
		gap: 8px;
	}

	.watering img {
		width: 24px;
		height: auto;
		opacity: 0.8;
		display: block;
	}

	@media (prefers-reduced-motion: reduce) {
		.logos a {
			transition: none;
		}
	}
</style>
