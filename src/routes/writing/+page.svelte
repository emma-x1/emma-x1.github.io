<script lang="ts">
	import { formatDate } from '$lib/utils'
	import Footer from '$lib/components/Footer.svelte'

	let { data } = $props()
</script>

<svelte:head>
	<title>Writing — Emma Xing</title>
	<meta name="description" content="Notes and essays on AI, interpretability, and building thoughtfully." />
</svelte:head>

<h1>Writing</h1>
<p>I've found that the way that I learn best is through writing and synthesizing.</p>
<p>Broadly, I'm interested in: </p>
<ul class="tight-list">
	<li>Interpretability in AI - how do we know what we know?</li>
	<li>Applying ML to bio and neuro systems to understand ourselves and science better</li>
	<li>Agentic AI and data</li>
	<li>Using tech thoughtfully and building the right thing</li>
</ul>

<section>
	<h2>Posts</h2>
	<ul class="posts">
		{#each data.posts as post (post.slug)}
			<li class="post">
				<a href={`/writing/${post.slug}`} class="title">{post.title}</a>
				<p class="date">{formatDate(post.date)} - {post.description}</p>
			</li>
		{/each}
	</ul>
</section>

<Footer />

<style>
	ul {
		list-style: none;
		padding: 0;
	}

	li {
		margin-bottom: 2rem;
	}

	.tight-list {
		list-style-type: disc;
		margin: 0.8rem;
		line-height: 1;
	}

	.posts {
		display: grid;

		.title {
			text-transform: capitalize;
		}
	}
</style>
