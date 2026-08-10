<script lang="ts">
	import { onMount } from 'svelte'

	export let chart: string

	let element: HTMLDivElement

	onMount(async () => {
		const mermaid = (await import('mermaid')).default

		mermaid.initialize({
			startOnLoad: false,
			theme: 'base',
			themeVariables: {
				background: '#0f172a',
				primaryColor: '#1e293b',
				primaryBorderColor: '#7dd3fc',
				primaryTextColor: '#e2e8f0',
				lineColor: '#94a3b8',
				clusterBkg: '#111827',
				clusterBorder: '#38bdf8'
			}
		})

		// IDs must be selector-safe: Math.random() alone yields a dot
		// (e.g. "0.54"), which breaks mermaid's internal `#id` lookups.
		const id = `mermaid-${Math.random().toString(36).slice(2)}`

		try {
			const { svg } = await mermaid.render(id, chart)
			if (element) element.innerHTML = svg
		} catch (e) {
			console.error('Mermaid render failed:', e)
		}
	})
</script>

<div bind:this={element}></div>
