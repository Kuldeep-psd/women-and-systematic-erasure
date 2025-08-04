<script>
	import favicon from '$lib/assets/favicon.svg';

	let { children } = $props();
	gsap.registerPlugin(ScrollTrigger);
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

{@render children?.()}
