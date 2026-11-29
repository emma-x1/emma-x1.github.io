<script lang="ts">
	import favicon from '$lib/assets/favicon.png';
	import logo from '$lib/assets/logo-dark.png';

	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<link rel="preconnect" href="https://fonts.googleapis.com" />
	<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="anonymous" />

	<link
		href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;1,400&family=Inter:ital,wght@0,400;0,500;0,700&display=swap"
		rel="stylesheet"
	/>
</svelte:head>

<header class="site-header">
	<a href="/"><img src={logo} alt="Home" /></a>
</header>

<div class="main">
	{@render children()}
</div>

<style>
	.main {
		padding-left: 5rem;
		padding-right: 5rem;
	}

	a {
		text-decoration: none;
		color: inherit;
	}

	.site-header {
		display: flex;
		align-items: center;
		padding: 1rem 0;
	}

	img {
		height: 3rem;
	}

	:global(:root) {
		--main-light: #f2e9e4;
		background-color: var(--main-light);
	}

	:global(body) {
		font-family: 'Inter', system-ui, sans-serif;
	}

	:global(h1, h2, h3) {
		font-family: 'Cormorant Garamond', serif;
	}
</style>
