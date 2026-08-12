<!-- src/lib/components/ProjectModal.svelte -->
<script lang="ts">
	import { onMount } from 'svelte';
	import type { Project } from '$lib/data/projects';

	let { project, onclose }: { project: Project; onclose: () => void } = $props();

	onMount(() => {
		document.body.style.overflow = 'hidden';
		return () => (document.body.style.overflow = '');
	});
</script>

<svelte:window onkeydown={(e) => e.key === 'Escape' && onclose()} />

<!-- svelte-ignore a11y_click_events_have_key_events -->
<!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
<div
	class="backdrop"
	role="dialog"
	aria-modal="true"
	aria-label={project.name}
	tabindex="-1"
	onclick={onclose}
>
	<!-- svelte-ignore a11y_click_events_have_key_events -->
	<!-- svelte-ignore a11y_no_static_element_interactions -->
	<div class="modal" onclick={(e) => e.stopPropagation()}>
		<button class="close" type="button" onclick={onclose} aria-label="Close">×</button>

		<header>
			<h2>{project.name}</h2>
			{#if project.year || project.status}
				<p class="sub">
					{[project.year, project.status].filter(Boolean).join(' · ')}
				</p>
			{/if}
		</header>

		{#if project.image}
			<img src={project.image} alt={project.name} />
		{/if}

		{#if project.video}
			<!-- svelte-ignore a11y_media_has_caption -->
			<video controls src={project.video}></video>
		{/if}

		<p class="long">{project.longDescription ?? project.description}</p>

		<ul class="tech">
			{#each project.tech as t (t)}
				<li>{t}</li>
			{/each}
		</ul>

		<div class="links">
			{#if project.url}
				<a href={project.url} target="_blank" rel="noopener noreferrer">Live →</a>
			{/if}
			{#if project.repo}
				<a href={project.repo} target="_blank" rel="noopener noreferrer">Source →</a>
			{/if}
			{#if project.post}
				<a href={`/writing/${project.post}`}>Writing →</a>
			{/if}
		</div>
	</div>
</div>

<style>
	.backdrop {
		position: fixed;
		inset: 0;
		background: rgba(0, 0, 0, 0.45);
		display: flex;
		justify-content: center;
		align-items: center;
		z-index: 100;
	}

	.modal {
		background: white;
		width: min(640px, 80vw);
		max-height: 85vh;
		overflow-y: auto;
		padding: 2rem 2.25rem;
		border-radius: 20px;
		position: relative;
	}

	img,
	video {
		width: 100%;
		border-radius: 12px;
		margin: 1rem 0;
	}

	.sub {
		margin: 0.25rem 0 0;
		font-size: 0.85rem;
		opacity: 0.6;
		text-transform: capitalize;
	}

	.long {
		line-height: 1.6;
		margin-top: 1rem;
	}

	.tech {
		list-style: none;
		padding: 0;
		display: flex;
		gap: 0.5rem;
		flex-wrap: wrap;
		margin-top: 1rem;
	}

	.tech li {
		background: #f0f0f0;
		padding: 0.3rem 0.6rem;
		border-radius: 999px;
		font-size: 0.8rem;
	}

	.links {
		display: flex;
		gap: 1rem;
		margin-top: 1.25rem;
	}

	.close {
		position: absolute;
		top: 1rem;
		right: 1rem;
		background: none;
		border: none;
		font-size: 1.5rem;
		cursor: pointer;
	}
</style>
