<script>
    import { onMount } from "svelte";
    import { gsap } from "gsap";

    let bubbleElements = [];
    let timelines = [];

    const bubbleCount = 15;

    function popBubble(index) {
        const bubble = bubbleElements[index];
        const timeline = timelines[index];

        if (!timeline.isActive()) return;

        timeline.pause();

        gsap.to(bubble, {
            scale: 1.2,
            opacity: 0,
            duration: 0.1,
            ease: "power2.in",
            onComplete: () => {
                gsap.set(bubble, {
                    scale: 1,
                    opacity: 1,
                    y: 0,
                    x: 0,
                    rotation: 0,
                });
                timeline.restart();
            },
        });
    }

    onMount(() => {
        bubbleElements.forEach((bubble, i) => {
            const duration = gsap.utils.random(10, 20);
            const delay = gsap.utils.random(0, 10);
            const xDrift = gsap.utils.random(-50, 50);

            const tl = gsap.timeline({
                repeat: -1,
                delay: delay,
            });

            tl.to(bubble, {
                y: "-110vh",
                x: `+=${xDrift}px`,
                rotation: gsap.utils.random(-60, 60),
                duration: duration,
                ease: "none",
            });

            timelines[i] = tl;
        });
    });
</script>

<div class="bubble-container">
    {#each Array(bubbleCount) as _, i}
        {@const size = gsap.utils.random(60, 220)}
        {@const initialX = gsap.utils.random(5, 95)}
        {@const initialY = gsap.utils.random(105, 120)}

        <img
            bind:this={bubbleElements[i]}
            src="/assets/bubble.png"
            alt="Floating bubble"
            class="bubble"
            style="
        width: {size}px;
        height: {size}px;
        left: {initialX}%;
        top: {initialY}%;
      "
            on:click={() => popBubble(i)}
        />
    {/each}
</div>

<style>
    .bubble-container {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        overflow: hidden;
        z-index: 100;
    }

    .bubble {
        position: absolute;
        transform: translateY(0);
        cursor: pointer;
    }
</style>
