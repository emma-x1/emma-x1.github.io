<script lang="ts">
	import type { Project } from '$lib/data/projects';

	let { project, onopen }: { project: Project; onopen: (p: Project) => void } = $props();
	let hovered = $state(false);
</script>

<button
	class="card"
	type="button"
	onmouseenter={() => (hovered = true)}
	onmouseleave={() => (hovered = false)}
	onclick={() => onopen(project)}
>
	<h3>{project.name}</h3>
	<p>{project.description}</p>

	<div class="meta">
		{#each project.tech as t (t)}
			<span class="tech">{t}</span>
		{/each}
	</div>

	<span class="view" class:visible={hovered}>View →</span>
</button>

<style>
	.card {
		border-radius: 14px;
		padding: 1.5rem;
		border: 1px solid rgba(0, 0, 0, 0.08);
		cursor: pointer;
		transition:
			transform 0.2s ease,
			box-shadow 0.2s ease;

		/* reset the button defaults so it still reads as a card */
		display: block;
		width: 100%;
		text-align: left;
		background: none;
		font: inherit;
		color: inherit;
	}

	.card:hover,
	.card:focus-visible {
		transform: translateY(-2px);
		box-shadow: 0 8px 24px rgba(0, 0, 0, 0.08);
	}

	h3 {
		margin: 0;
		font-size: 1.05rem;
	}

	p {
		margin-top: 0.5rem;
		opacity: 0.85;
	}

	.meta {
		display: flex;
		flex-wrap: wrap;
		gap: 0.4rem;
		margin-top: 0.75rem;
	}

	.tech {
		background: rgba(0, 0, 0, 0.05);
		padding: 0.2rem 0.55rem;
		border-radius: 999px;
		font-size: 0.72rem;
		opacity: 0.75;
	}

	.view {
		display: inline-block;
		margin-top: 0.75rem;
		opacity: 0;
		transition: opacity 0.15s ease;
		font-weight: 500;
	}

	.visible {
		opacity: 1;
	}

	@media (prefers-reduced-motion: reduce) {
		.card {
			transition: none;
		}
	}
</style>
