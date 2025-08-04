<script>
    import { onMount } from "svelte";
    import gsap from "gsap";
    import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
    import Lenis from "@studio-freight/lenis";

    onMount(() => {
        // 1. Register the GSAP ScrollTrigger plugin
        gsap.registerPlugin(ScrollTrigger);

        // 2. Initialize Lenis for smooth scrolling
        const lenis = new Lenis();

        function raf(time) {
            lenis.raf(time);
            requestAnimationFrame(raf);
        }

        requestAnimationFrame(raf);

        // This is a crucial step to make ScrollTrigger work with Lenis.
        // We update ScrollTrigger on every tick of Lenis's scroll event.
        lenis.on("scroll", ScrollTrigger.update);

        // Another helper function from GSAP to proxy scroller events to Lenis
        gsap.ticker.add((time) => {
            lenis.raf(time * 1000);
        });

        gsap.ticker.lagSmoothing(0);

        // --- ANIMATIONS ---

        // 3. Pudding-style Narrative Animation (First Section)
        // The h1 will fade out and move up as we scroll away from the top
        gsap.to(".pudding-title", {
            opacity: 0,
            yPercent: -50,
            ease: "power1.in",
            scrollTrigger: {
                trigger: ".pudding-section",
                start: "top top", // when the top of the trigger hits the top of the viewport
                end: "bottom center", // end when the bottom of the trigger hits the center of the viewport
                scrub: true, // smooth scrubbing, links animation progress to scroll progress
            },
        });

        // 4. Scroll-Triggered Section Animation (Second Section)
        // The h2 and the #viz div will fade and slide in from the left
        const scrollViz = document.querySelector(".scroll-viz-section");
        gsap.from(scrollViz, {
            opacity: 0,
            x: -100, // Start 100px to the left
            duration: 1.5,
            ease: "power3.out",
            scrollTrigger: {
                trigger: scrollViz,
                start: "top 80%", // when the top of the trigger is 80% down from the top of the viewport
                end: "bottom top",
                toggleActions: "play none none reverse", // play on enter, reverse on leave
                // markers: true, // Uncomment to see the start/end markers for debugging
            },
        });

        // Animate the box inside the second section
        gsap.to("#viz", {
            rotation: 360,
            x: 100,
            duration: 2,
            scrollTrigger: {
                trigger: "#viz",
                start: "top bottom",
                end: "bottom top",
                scrub: 1, // scrub value of 1 for a slight delay
                // markers: true,
            },
        });

        // Cleanup function to kill all ScrollTriggers when the component is destroyed
        // This is important for Svelte's component lifecycle to prevent memory leaks
        return () => {
            ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
            // Optional: you might want to destroy Lenis instance as well
            // lenis.destroy();
        };
    });

    onMount(() => {
        // 1. Initialize Core Libraries
        gsap.registerPlugin(ScrollTrigger);
        const lenis = new Lenis();

        lenis.on("scroll", ScrollTrigger.update);
        gsap.ticker.add((time) => {
            lenis.raf(time * 1000);
        });
        gsap.ticker.lagSmoothing(0);

        function raf(time) {
            lenis.raf(time);
            requestAnimationFrame(raf);
        }
        requestAnimationFrame(raf);

        // --- NARRATIVE ANIMATIONS ---
        // The following blocks correspond to your narrative outline.
        // They are placeholders to be filled with specific animations.

        // 1. Intro: The Game Was Never Fair
        // TODO: Animate the character trying to jump and getting pushed back.
        gsap.from(".intro-character", {
            scrollTrigger: {
                trigger: "#intro",
                start: "top center",
                toggleActions: "play none none none",
            },
            // Example animation:
            y: 50,
            opacity: 0,
            duration: 1.5,
            ease: "power3.out",
        });

        // 2. The Myth of Meritocracy (Pinned Section Example)
        // Here, we pin the section and animate elements inside as we scroll through it.
        // TODO: Animate the funnel graphic and the year-slider.
        gsap.timeline({
            scrollTrigger: {
                trigger: "#meritocracy",
                pin: true, // Pin the section while scrolling through it
                start: "top top",
                end: "+=2000", // The "scroll distance" for this pinned animation
                scrub: 1,
            },
        })
            .from("#funnel-viz .layer-1", { opacity: 0, scale: 0.8 }, 0)
            .from("#funnel-viz .layer-2", { opacity: 0, scale: 0.8 }, 0.2)
            .from("#funnel-viz .layer-3", { opacity: 0, scale: 0.8 }, 0.4)
            .to("#year-slider-viz", { xPercent: 100, ease: "none" }, 0.5); // Animate slider across the screen

        // 3. Systemic Theft: Stories of Erasure
        // TODO: Create scroll-triggered reveals for each story.
        // We use a loop and stagger to animate each story card in.
        const storyCards = gsap.utils.toArray(".story-card");
        storyCards.forEach((card) => {
            gsap.from(card, {
                opacity: 0,
                y: 100,
                scrollTrigger: {
                    trigger: card,
                    start: "top 85%",
                    toggleActions: "play none none reverse",
                },
            });
        });

        // 4. The False Timeline of Progress
        // TODO: Animate the timeline cards and overlayed data.
        // This could be another pinned section where cards slide horizontally.
        const timelineCards = gsap.utils.toArray(".timeline-card");
        gsap.to(timelineCards, {
            xPercent: -100 * (timelineCards.length - 1),
            ease: "none",
            scrollTrigger: {
                trigger: "#timeline .timeline-wrapper",
                pin: true,
                scrub: 1,
                end: () =>
                    "+=" +
                    document.querySelector(".timeline-container").offsetWidth,
            },
        });

        // 5. The Game: "Playing Against History"
        // This section is mostly a placeholder for the game embed.
        // TODO: Load and initialize the game when this section is in view.
        gsap.from("#retro-game-embed", {
            scale: 0.8,
            opacity: 0,
            scrollTrigger: {
                trigger: "#game",
                start: "top 60%",
                toggleActions: "play none none reverse",
            },
        });

        // 6. Why Winning Isn’t the Point
        // TODO: Animate the testimonials and the "left STEM" chart.
        gsap.from("#winning .content-wrapper > *", {
            opacity: 0,
            y: 50,
            stagger: 0.3,
            scrollTrigger: {
                trigger: "#winning",
                start: "top 70%",
                toggleActions: "play none none reverse",
            },
        });

        // 7. The Cost of Being Forgotten
        // TODO: Animate the "wall of names" and the bar charts.
        gsap.from("#cost .content-wrapper > *", {
            opacity: 0,
            y: 50,
            stagger: 0.3,
            scrollTrigger: {
                trigger: "#cost",
                start: "top 70%",
                toggleActions: "play none none reverse",
            },
        });

        // 8. So What Now?
        // TODO: Animate the final chart and call-to-action buttons.
        gsap.from("#cta .content-wrapper > *", {
            opacity: 0,
            y: 50,
            stagger: 0.3,
            scrollTrigger: {
                trigger: "#cta",
                start: "top 70%",
                toggleActions: "play none none reverse",
            },
        });

        // --- Cleanup ---
        return () => {
            ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
            lenis.destroy(); // Optional: destroy Lenis instance on component unmount
        };
    });
</script>

<main>
    <section class="pudding-section">
        <div class="pudding-content">
            <h1 class="pudding-title">Women's History</h1>
            <p>Scroll down to begin the journey.</p>
        </div>
    </section>

    <section class="scroll-section">
        <div class="scroll-viz-section">
            <h2>Scroll-Triggered Section</h2>
            <p>This content appears as you scroll.</p>
            <div id="viz"></div>
        </div>
    </section>

    <section class="final-section">
        <h2>End of Page</h2>
    </section>
</main>

<main>
    <section id="intro" class="narrative-section text-center">
        <div class="content-wrapper">
            <div class="intro-character">[Placeholder: Animated character]</div>
            <h2>The Game Was Never Fair</h2>
            <p>
                [Placeholder: Introductory paragraph outlining the narrative arc
                and framing the main thesis that privilege is invisible to those
                who have it.]
            </p>
        </div>
    </section>

    <section id="meritocracy" class="narrative-section">
        <div class="content-wrapper">
            <h2>The Myth of Meritocracy</h2>
            <p>"Women were there. They were just erased.”</p>
            <div class="viz-container">
                <div id="funnel-viz">
                    [Placeholder: Animated funnel of women from entry-level to
                    leadership]
                    <div class="layer-1">Entry: 50%</div>
                    <div class="layer-2">Mid-Level: 30%</div>
                    <div class="layer-3">Leadership: 15%</div>
                </div>
                <div id="year-slider-viz">
                    [Placeholder: Slider showing year-wise presence]
                </div>
            </div>
        </div>
    </section>

    <section id="erasure" class="narrative-section">
        <div class="content-wrapper">
            <h2>Systemic Theft: Stories of Erasure</h2>
            <div class="story-grid">
                <div class="story-card">
                    [Placeholder: Story of Rosalind Franklin]
                </div>
                <div class="story-card">
                    [Placeholder: Story of Lillian Gish]
                </div>
                <div class="story-card">
                    [Placeholder: Story of Joan Clarke]
                </div>
                <div class="story-card">
                    [Placeholder: Story of Margaret Hamilton]
                </div>
            </div>
            <div class="swipe-gallery">
                [Placeholder: "Swipe" gallery of 10 more blurbs]
            </div>
        </div>
    </section>

    <section id="timeline" class="narrative-section">
        <div class="content-wrapper text-center">
            <h2>The False Timeline of Progress</h2>
            <p>
                “The Renaissance. The Enlightenment. The Industrial Age. For
                whom?”
            </p>
        </div>
        <div class="timeline-wrapper">
            <div class="timeline-container">
                <div class="timeline-card">
                    [Placeholder: Era Card - Renaissance]
                </div>
                <div class="timeline-card">
                    [Placeholder: Era Card - Enlightenment]
                </div>
                <div class="timeline-card">
                    [Placeholder: Era Card - Industrial Age]
                </div>
                <div class="timeline-card">
                    [Placeholder: Era Card - Digital Age]
                </div>
            </div>
        </div>
    </section>

    <section id="game" class="narrative-section text-center">
        <div class="content-wrapper">
            <h2>Playing Against History</h2>
            <p>“Now, experience it for yourself.”</p>
            <div id="retro-game-embed">
                [Placeholder: Embedded retro-style side scroller game]
            </div>
            <p>
                [Placeholder: On-screen narration during game will appear here.]
            </p>
        </div>
    </section>

    <section id="winning" class="narrative-section">
        <div class="content-wrapper">
            <h2>Why Winning Isn’t the Point</h2>
            <p>“Even the winners were playing on someone else’s terms.”</p>
            <div class="viz-container">
                <div class="testimonial-viz">
                    [Placeholder: Testimonials/Quotes]
                </div>
                <div class="chart-viz">
                    [Placeholder: Chart - % of women who left STEM]
                </div>
            </div>
            <h3 class="highlight-text">Survival ≠ Equality.</h3>
        </div>
    </section>

    <section id="cost" class="narrative-section">
        <div class="content-wrapper">
            <h2>The Cost of Being Forgotten</h2>
            <p>"History doesn’t remember the silenced."</p>
            <div class="viz-container">
                <div id="name-wall-viz">
                    [Placeholder: Scrollable wall of names with user
                    interaction]
                </div>
                <div id="nobel-chart-viz">
                    [Placeholder: Bar chart of Nobel Prizes by gender]
                </div>
            </div>
        </div>
    </section>

    <section id="cta" class="narrative-section">
        <div class="content-wrapper">
            <h2>So What Now?</h2>
            <p>“The game is changing—but it’s still rigged.”</p>
            <div class="viz-container">
                <div id="current-stats-viz">
                    [Placeholder: Interactive chart of 2020s representation]
                </div>
            </div>
            <div class="cta-buttons">
                <button>[Placeholder: Learn about forgotten women]</button>
                <button>[Placeholder: Support representation]</button>
                <button>[Placeholder: Understand the systems]</button>
            </div>
            <p class="outro-disclosure">
                [Placeholder: Outro and disclosure text]
            </p>
        </div>
    </section>
</main>

<style>
    /* --- GLOBAL & TYPOGRAPHY STYLES (PLACEHOLDERS) --- */
    :global(body) {
        margin: 0;
        font-family: "Georgia", serif;
        background-color: #fdf8f0; /* A warm, off-white paper color */
        color: #3d352e; /* Dark brown, softer than black */
    }

    main {
        width: 100%;
        overflow-x: hidden; /* Critical for horizontal scroll animations */
    }

    h2 {
        font-family: "Helvetica Neue", sans-serif;
        font-size: clamp(2.5rem, 6vw, 4rem);
        font-weight: 700;
        margin-bottom: 1rem;
        color: #b56576; /* Muted rose color */
    }

    p {
        font-size: clamp(1rem, 2.5vw, 1.2rem);
        line-height: 1.7;
        max-width: 65ch; /* Good for readability */
    }

    .text-center {
        text-align: center;
    }
    .text-center p {
        margin-left: auto;
        margin-right: auto;
    }

    /* --- SECTION & LAYOUT STYLES --- */
    .narrative-section {
        min-height: 100vh;
        width: 100%;
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        padding: 5vh 5vw;
        box-sizing: border-box;
        position: relative;
    }

    .content-wrapper {
        width: 100%;
        max-width: 1200px;
    }

    .viz-container {
        margin-top: 4rem;
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 2rem;
        align-items: center;
    }

    /* --- SPECIFIC SECTION STYLES (PLACEHOLDERS) --- */

    /* 1. Intro */
    #intro .intro-character {
        width: 100px;
        height: 100px;
        background: #6d597a;
        border-radius: 50%;
        margin: 0 auto 2rem;
    }

    /* 2. Meritocracy */
    #meritocracy {
        background-color: #eac4d5;
    }
    #funnel-viz,
    #year-slider-viz {
        min-height: 300px;
        background: rgba(255, 255, 255, 0.3);
        padding: 1rem;
        border-radius: 8px;
    }
    #funnel-viz .layer-1,
    #funnel-viz .layer-2,
    #funnel-viz .layer-3 {
        padding: 1rem;
        background: #843b62;
        color: white;
        text-align: center;
        margin: 1rem auto;
        width: 90%;
    }
    #funnel-viz .layer-2 {
        width: 70%;
    }
    #funnel-viz .layer-3 {
        width: 50%;
    }

    /* 3. Erasure */
    .story-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
        gap: 2rem;
        margin-top: 3rem;
    }
    .story-card {
        min-height: 200px;
        background: #d8e2dc;
        padding: 1.5rem;
        border-radius: 4px;
    }
    .swipe-gallery {
        margin-top: 3rem;
        min-height: 150px;
        width: 100%;
        background: #ccc;
        text-align: center;
        line-height: 150px;
    }

    /* 4. Timeline */
    #timeline {
        padding-top: 5vh;
        padding-bottom: 0;
        min-height: auto; /* Height will be determined by pin */
    }
    .timeline-wrapper {
        height: 100vh;
        width: 100%;
        display: flex;
        justify-content: flex-start;
        align-items: center;
    }
    .timeline-container {
        display: flex;
        /* width is calculated by JS, but set a base */
        width: 400vw;
    }
    .timeline-card {
        width: 100vw;
        height: 60vh;
        padding: 2rem;
        margin: 0 5vw;
        flex-shrink: 0;
        background: #ffe5d9;
        border: 2px solid #3d352e;
        box-sizing: border-box;
    }

    /* 5. Game */
    #retro-game-embed {
        width: 100%;
        max-width: 900px;
        height: 60vh;
        background: #333;
        margin: 2rem auto;
        border: 4px solid #3d352e;
        color: white;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 1.5rem;
    }

    /* 6. Winning */
    .highlight-text {
        font-size: 2rem;
        text-align: center;
        margin-top: 4rem;
        background: #ffcdb2;
        padding: 1rem;
    }

    /* 7. Cost */
    #name-wall-viz,
    #nobel-chart-viz,
    #current-stats-viz,
    .testimonial-viz,
    .chart-viz {
        min-height: 400px;
        background: rgba(0, 0, 0, 0.05);
        border-radius: 8px;
    }

    /* 8. CTA */
    .cta-buttons {
        display: flex;
        justify-content: center;
        gap: 1rem;
        margin: 3rem 0;
    }
    .cta-buttons button {
        font-size: 1rem;
        padding: 1rem 1.5rem;
        background-color: #b56576;
        color: white;
        border: none;
        border-radius: 5px;
        cursor: pointer;
        transition: background-color 0.3s;
    }
    .cta-buttons button:hover {
        background-color: #6d597a;
    }
    .outro-disclosure {
        margin-top: 4rem;
        font-size: 0.9rem;
        text-align: center;
        opacity: 0.7;
    }
    /* Basic Reset & Body Styles */
    :global(body) {
        margin: 0;
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto,
            Oxygen, Ubuntu, Cantarell, "Open Sans", "Helvetica Neue", sans-serif;
        background-color: #f0f0f0;
        color: #333;
    }

    main {
        width: 100%;
        overflow-x: hidden; /* Prevent horizontal scrollbars from animations */
    }

    /* Section Styling to create scroll space */
    section {
        min-height: 100vh; /* Make each section at least the height of the viewport */
        display: flex;
        justify-content: center;
        align-items: center;
        width: 100%;
        padding: 2rem;
        box-sizing: border-box;
    }

    /* Pudding-Style Section 1 */
    .pudding-section {
        background-color: #e3f2fd;
        text-align: center;
    }

    .pudding-content {
        max-width: 600px;
    }

    .pudding-title {
        font-size: clamp(2.5rem, 8vw, 5rem); /* Responsive font size */
        margin: 0;
        color: #0d47a1;
    }

    /* Scroll-Triggered Section 2 */
    .scroll-section {
        background-color: #fff9c4;
        justify-content: flex-start; /* Align content to the left */
    }

    .scroll-viz-section {
        max-width: 50%;
        padding: 2rem;
    }

    .scroll-viz-section h2 {
        font-size: clamp(2rem, 6vw, 3.5rem);
        color: #f57f17;
    }

    #viz {
        width: 100px;
        height: 100px;
        background-color: #f57f17;
        margin-top: 2rem;
        border-radius: 8px;
    }

    /* Final Section */
    .final-section {
        background-color: #eceff1;
    }
</style>
