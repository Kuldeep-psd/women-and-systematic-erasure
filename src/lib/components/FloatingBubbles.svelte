<script>
    import { onMount } from "svelte";
    import { gsap } from "gsap";

    let container;
    let bubbleElements = [];
    let popBubble = () => {};

    // Stable initial markup avoids a different random layout during hydration.
    const bubbles = Array.from({ length: 15 }, (_, i) => ({
        size: 60 + ((i * 73) % 160),
        left: 5 + ((i * 29) % 90),
        top: 105 + ((i * 7) % 15),
    }));

    onMount(() => {
        const media = gsap.matchMedia();
        media.add("(prefers-reduced-motion: no-preference)", () => {
            gsap.set(bubbleElements, { opacity: 1, scale: 1 });
            let inView = false;
            const timelines = bubbleElements.map((bubble, i) =>
                gsap.timeline({ repeat: -1, delay: i * 0.6, paused: true }).to(bubble, {
                    y: () => -container.clientHeight * 1.45,
                    x: (i % 2 ? 1 : -1) * (20 + i * 2),
                    rotation: (i % 2 ? 1 : -1) * 35,
                    duration: 12 + (i % 7),
                    ease: "none",
                })
            );
            const updatePlayback = () => {
                timelines.forEach(timeline => timeline.paused(!inView || document.hidden));
            };
            const observer = new IntersectionObserver(([entry]) => {
                inView = entry.isIntersecting;
                updatePlayback();
            });
            observer.observe(container);
            document.addEventListener("visibilitychange", updatePlayback);

            popBubble = (index) => {
                const bubble = bubbleElements[index];
                const timeline = timelines[index];
                if (!timeline?.isActive()) return;
                timeline.pause();
                gsap.to(bubble, {
                    scale: 1.2,
                    opacity: 0,
                    duration: 0.12,
                    overwrite: "auto",
                    onComplete: () => {
                        gsap.set(bubble, { scale: 1, opacity: 1 });
                        timeline.restart();
                        updatePlayback();
                    },
                });
            };

            return () => {
                popBubble = () => {};
                observer.disconnect();
                document.removeEventListener("visibilitychange", updatePlayback);
                gsap.killTweensOf(bubbleElements);
            };
        }, container);
        return () => media.revert();
    });
</script>

<div class="bubble-container" bind:this={container} aria-hidden="true">
    {#each bubbles as bubble, i}
        <img
            bind:this={bubbleElements[i]}
            src="/assets/bubble.png"
            alt=""
            draggable="false"
            class="bubble"
            style="width: {bubble.size}px; height: {bubble.size}px; left: {bubble.left}%; top: {bubble.top}%;"
            onpointerdown={() => popBubble(i)}
        />
    {/each}
</div>

<style>
    .bubble-container {
        position: absolute;
        inset: 0;
        overflow: hidden;
        z-index: 1;
        pointer-events: none;
    }
    .bubble {
        position: absolute;
        max-width: 35vw;
        max-height: 35vw;
        pointer-events: auto;
        cursor: pointer;
        user-select: none;
    }
    @media (prefers-reduced-motion: reduce) {
        .bubble-container { display: none; }
    }
</style>
