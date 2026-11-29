<script lang="ts">
	import 'katex/dist/katex.min.css'
	import { formatDate } from '$lib/utils'
	import Footer from '$lib/components/Footer.svelte'

	let { data } = $props()

	// ```mermaid blocks in markdown become <div class="mermaid"> (see remark-mermaid.js).
	// Only pull in the (large) mermaid bundle on posts that actually have one, and
	// re-run on client-side navigation between posts.
	$effect(() => {
		void data.meta
		if (!document.querySelector('.prose .mermaid')) return

		import('mermaid').then(({ default: mermaid }) => {
			mermaid.initialize({ startOnLoad: false, theme: 'default' })
			mermaid.run({ querySelector: '.prose .mermaid' })
		})
	})
</script>

<svelte:head>
	<title>{data.meta.title}</title>
	<meta name="description" content={data.meta.description} />
	<meta property="og:type" content="article" />
	<meta property="og:title" content={data.meta.title} />
	<meta property="og:description" content={data.meta.description} />
</svelte:head>

<a href="/writing">Back to Writing</a>
<article>
	<hgroup>
		<h1>{data.meta.title}</h1>
		<p>{formatDate(data.meta.date)}</p>
	</hgroup>

	<div class="tags">
		{#each data.meta.categories as category (category)}
			<span>&num;{category}</span>
		{/each}
	</div>

	<div class="prose">
		<data.content />
	</div>
</article>

<Footer />

<style>
	article {
		margin-inline: auto;

		h1 {
			text-transform: capitalize;
		}

		h1 + p {
			margin-top: 0;
		}

		.tags {
			display: flex;
			margin-top: 0;
		}
	}
</style>
