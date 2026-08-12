<script lang="ts">
	import { onMount } from 'svelte';
	import { goto } from '$app/navigation';
	import { page } from '$app/state';
	import Footer from '$lib/components/Footer.svelte';

	let { data } = $props();

	let activeTags = $state<string[]>(
		page.url.searchParams.get('tags')?.split(',').filter(Boolean) ?? []
	);
	let favoritesOnly = $state(page.url.searchParams.get('fav') === '1');

	let mounted = $state(false);
	onMount(() => (mounted = true));

	$effect(() => {
		const params = new URLSearchParams();
		if (activeTags.length) params.set('tags', activeTags.join(','));
		if (favoritesOnly) params.set('fav', '1');

		if (!mounted) return;
		const qs = params.toString();
		goto(qs ? `/media?${qs}` : '/media', {
			replaceState: true,
			noScroll: true,
			keepFocus: true
		});
	});

	function toggleTag(tag: string) {
		activeTags = activeTags.includes(tag)
			? activeTags.filter((t) => t !== tag)
			: [...activeTags, tag];
	}

	function clear() {
		activeTags = [];
		favoritesOnly = false;
	}

	const sections = $derived(
		data.sections
			.map((section) => ({
				...section,
				entries: section.entries.filter(
					(entry) =>
						(activeTags.length === 0 || entry.tags.some((t) => activeTags.includes(t))) &&
						(!favoritesOnly || entry.favorite)
				)
			}))
			.filter((section) => section.entries.length > 0)
	);

	const shown = $derived(sections.reduce((n, section) => n + section.entries.length, 0));
	const filtering = $derived(activeTags.length > 0 || favoritesOnly);
</script>

<svelte:head>
	<title>Media — Emma Xing</title>
	<meta name="description" content="Things I've read, watched, and listened to." />
</svelte:head>

<h1>Media</h1>
<p class="intro">
	Things I've read, watched, and listened to. The inputs to my mind.
</p>

<div class="controls">
	<div class="chips">
		{#each data.tags as tag (tag)}
			<button
				type="button"
				class="chip"
				class:on={activeTags.includes(tag)}
				aria-pressed={activeTags.includes(tag)}
				onclick={() => toggleTag(tag)}
			>
				{tag}
			</button>
		{/each}

		<button
			type="button"
			class="chip star"
			class:on={favoritesOnly}
			aria-pressed={favoritesOnly}
			onclick={() => (favoritesOnly = !favoritesOnly)}
		>
			★ favorites
		</button>
	</div>

	<p class="count">
		{shown} of {data.total}
		{#if filtering}
			<button type="button" class="clear" onclick={clear}>clear</button>
		{/if}
	</p>
</div>

{#each sections as section, i (section.type)}
	<section class="group">
		<h2>
			<span class="num">{String(i + 1).padStart(2, '0')}</span>
			{section.label}
		</h2>

		<ul>
			{#each section.entries as entry (entry.id)}
				<li>
					<div class="line">
						{#if entry.url}
							<a href={entry.url} target="_blank" rel="noopener noreferrer">{entry.title}</a>
						{:else}
							<span class="title">{entry.title}</span>
						{/if}
						{#if entry.favorite}<span class="fav" aria-label="favorite">★</span>{/if}
					</div>

					{#if entry.creator}
						<p class="creator">{entry.creator}</p>
					{/if}
					{#if entry.take}
						<p class="take">{entry.take}</p>
					{/if}
				</li>
			{/each}
		</ul>
	</section>
{:else}
	<p class="empty">
		Nothing matches those filters. <button type="button" class="clear" onclick={clear}
			>Clear them</button
		>.
	</p>
{/each}

<Footer />

<style>
	.intro {
		max-width: 34rem;
		opacity: 0.8;
	}

	.controls {
		display: flex;
		flex-wrap: wrap;
		align-items: baseline;
		justify-content: space-between;
		gap: 1rem;
		margin: 2rem 0 1rem;
		padding-bottom: 1rem;
		border-bottom: 1px solid rgba(0, 0, 0, 0.12);
	}

	.chips {
		display: flex;
		flex-wrap: wrap;
		gap: 0.4rem;
	}

	.chip {
		font: inherit;
		font-size: 0.78rem;
		padding: 0.25rem 0.7rem;
		border-radius: 999px;
		border: 1px solid rgba(0, 0, 0, 0.18);
		background: none;
		cursor: pointer;
		transition:
			background 0.15s ease,
			color 0.15s ease;
	}

	.chip:hover {
		background: rgba(0, 0, 0, 0.06);
	}

	.chip.on {
		background: #22223b;
		border-color: #22223b;
		color: #f2e9e4;
	}

	.count {
		font-size: 0.8rem;
		opacity: 0.6;
		margin: 0;
		white-space: nowrap;
	}

	.clear {
		font: inherit;
		font-size: inherit;
		background: none;
		border: none;
		padding: 0;
		margin-left: 0.4rem;
		text-decoration: underline;
		cursor: pointer;
		color: inherit;
	}

	.group {
		margin-top: 2.5rem;
	}

	.group h2 {
		display: flex;
		align-items: baseline;
		gap: 0.75rem;
		margin-bottom: 0.5rem;
	}

	.num {
		font-family: 'Inter', system-ui, sans-serif;
		font-size: 0.75rem;
		opacity: 0.45;
		letter-spacing: 0.08em;
	}

	ul {
		list-style: none;
		padding: 0;
		margin: 0;
	}

	li {
		padding: 0.9rem 0;
		border-bottom: 1px solid rgba(0, 0, 0, 0.07);
	}

	.line {
		display: flex;
		align-items: baseline;
		gap: 0.45rem;
	}

	.line a,
	.title {
		font-size: 1.02rem;
	}

	.fav {
		font-size: 0.75rem;
		opacity: 0.5;
	}

	.creator {
		margin: 0.15rem 0 0;
		font-size: 0.82rem;
		opacity: 0.55;
	}

	.take {
		margin: 0.35rem 0 0;
		max-width: 42rem;
		line-height: 1.5;
		opacity: 0.85;
	}

	.empty {
		margin-top: 2.5rem;
		opacity: 0.7;
	}
</style>
