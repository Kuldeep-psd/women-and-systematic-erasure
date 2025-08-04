<script>
	import favicon from '$lib/assets/favicon.svg';
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);
	let { children } = $props();
	gsap.registerPlugin(ScrollTrigger);
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

{@render children?.()}
