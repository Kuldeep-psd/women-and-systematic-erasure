<script>
    import favicon from '$lib/assets/favicon.svg';

    let { children } = $props();

</script>

<svelte:head>
    <link rel="icon" href={favicon} />
</svelte:head>
{@render children?.()}

<style>
    :global(*), :global(*::before), :global(*::after) { box-sizing: border-box; }
    :global(html) { color-scheme: light; scrollbar-gutter: stable; }
    :global(body) { margin: 0; color: #333; font-family: Arial, sans-serif; }
    :global(button), :global(input), :global(select) { font: inherit; }
    :global(button:focus-visible), :global(a:focus-visible),
    :global(input:focus-visible), :global(select:focus-visible),
    :global([tabindex]:focus-visible) {
        outline: 3px solid #853c60;
        outline-offset: 4px;
    }
    @media (prefers-reduced-motion: reduce) {
        :global(*), :global(*::before), :global(*::after) {
            scroll-behavior: auto !important;
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
        }
    }
</style>
