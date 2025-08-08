<script>
    import favicon from '$lib/assets/favicon.svg';
    import { onMount } from "svelte";

    let { children } = $props();

    onMount(async () => {
        const { gsap } = await import("gsap");
        const { ScrollTrigger } = await import("gsap/ScrollTrigger");
        gsap.registerPlugin(ScrollTrigger);
        // Your GSAP code here
    });
</script>

<svelte:head>
    <link rel="icon" href={favicon} />
</svelte:head>
{@render children?.()}

