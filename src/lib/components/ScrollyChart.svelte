<script>
    import { onMount } from "svelte";
    import { browser } from "$app/environment";
    import gsap from "gsap";
    import { ScrollTrigger } from "gsap/dist/ScrollTrigger";

    let activeAnnotation = -1;
    let chartContainer;
    let mainContainer;

    // --- COMBINED DATA (Text + Image + Position adjustment) ---
    const passages = [
        {
            image: "assets/Lise.jpg",
            // TWEAK THIS VALUE to move image up/down
            imgPosition: 'center 25%', 
            text: "<strong>Lise Meitner (1938)</strong>: Co-discovered nuclear fission with Otto Hahn, but Hahn received the 1944 Nobel Prize in Chemistry alone. Meitner was excluded despite her pivotal theoretical explanation."
        },
        {
            image: "assets/Rosa.jpg",
             // TWEAK THIS VALUE to move image up/down
            imgPosition: 'center 40%',
            text: "<strong>Rosalind Franklin (1953)</strong>: Produced critical X-ray diffraction images of DNA that enabled Watson and Crick's discovery. The 1962 Nobel Prize in Physiology or Medicine went to Watson, Crick, and Wilkins — Franklin had died in 1958 and was never honored."
        },
        {
            image: "assets/Wu.jpg",
             // TWEAK THIS VALUE to move image up/down
            imgPosition: 'center 10%',
            text: "<strong>Chien-Shiung Wu (1956)</strong>: Conducted the key experiment disproving the conservation of parity in weak interactions, but the 1957 Nobel Prize in Physics went to her male collaborators Tsung-Dao Lee and Chen-Ning Yang."
        },
        {
            image: "assets/Burnell.jpg",
             // TWEAK THIS VALUE to move image up/down
            imgPosition: 'center 40%',
            text: "<strong>Jocelyn Bell Burnell (1967)</strong>: Discovered the first radio pulsars while a PhD student. The 1974 Nobel Prize in Physics went to her supervisor Antony Hewish and Martin Ryle, leaving Bell Burnell unrecognized."
        }
    ];

    // --- LEFT PANE ANNOTATIONS (Labels only) ---
    const annotations = [
        { text: "<strong>Lise Meitner</strong><br><span style='font-size:0.8em; opacity:0.7'>(1938 / 1944)</span>", top: "61%", left: "38%" },
        { text: "<strong>Rosalind Franklin</strong><br><span style='font-size:0.8em; opacity:0.7'>(1953 / 1962)</span>", top: "58%", left: "44%" },
        { text: "<strong>Chien-Shiung Wu</strong><br><span style='font-size:0.8em; opacity:0.7'>(1956 / 1957)</span>", top: "56%", left: "47%" },
        { text: "<strong>Jocelyn Bell Burnell</strong><br><span style='font-size:0.8em; opacity:0.7'>(1967 / 1974)</span>", top: "52%", left: "53%" },
    ];

    onMount(async () => {
        if (!browser) return;

        // --- 1. Load Observable Chart ---
        try {
            const { Runtime, Inspector } = await import("https://cdn.jsdelivr.net/npm/@observablehq/runtime@5/dist/runtime.js");
            const { default: define } = await import("https://api.observablehq.com/d/db4326f9ccfbff31@227.js?v=4");

            const runtime = new Runtime();
            runtime.module(define, (name) => {
                if (name === "c2") {
                    return new Inspector(document.querySelector("#observablehq-chart"));
                }
            });
        } catch (e) {
            console.error("Failed to load Observable chart:", e);
        }

        // --- 2. ScrollTrigger Logic ---
        gsap.registerPlugin(ScrollTrigger);

        let ctx = gsap.context(() => {
            const passageElements = gsap.utils.toArray(".passage");

            passageElements.forEach((passage, index) => {
                ScrollTrigger.create({
                    trigger: passage,
                    start: "top center",
                    end: "bottom center",
                    onToggle: (self) => {
                        if (self.isActive) {
                            activeAnnotation = index;
                        }
                    },
                });
            });
        }, mainContainer);

        return () => ctx.revert();
    });
</script>

<svelte:head>
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@observablehq/inspector@5/dist/inspector.css" />
</svelte:head>

<div class="scrolly-wrapper" bind:this={mainContainer}>
    
    <div class="sticky-pane">
        <div class="glass-card" bind:this={chartContainer}>
            
            <div class="chart-header">
                <h2>The Nobel Gap</h2>
                <p>Cumulative Laureates by Gender (1901–2020)</p>
            </div>

            <div id="observablehq-chart"></div>

            <div class="annotations-layer">
                {#each annotations as annotation, i}
                    <div
                        class="annotation-box"
                        class:visible={activeAnnotation === i}
                        style="top: {annotation.top}; left: {annotation.left};"
                    >
                        {@html annotation.text}
                    </div>
                {/each}
            </div>
        </div>
    </div>

    <div class="scroll-pane">
        {#each passages as passage, i}
            <div class="passage" data-index={i}>
                <div class="passage-card" class:active={activeAnnotation === i}>
                    
                    <div class="card-header-img">
                        <img 
                            src={passage.image} 
                            alt="Portrait of scientist" 
                            style="object-position: {passage.imgPosition}"
                        />
                        <div class="img-overlay"></div>
                    </div>
                    
                    <div class="card-body">
                        <p>{@html passage.text}</p>
                    </div>
                    
                </div>
            </div>
        {/each}
    </div>
</div>

<style>
    /* Global Container */
    .scrolly-wrapper {
        position: relative;
        display: flex;
        align-items: flex-start;
        max-width: 1400px;
        margin: 0 auto;
        padding: 4rem 2rem;
        gap: 4rem;
    }

    /* --- Left Pane (Chart) --- */
    .sticky-pane {
        flex: 1.5;
        position: sticky;
        top: 5vh;
        height: 90vh;
        display: flex;
        align-items: center;
        justify-content: center;
    }

    .glass-card {
        position: relative;
        width: 100%;
        height: 100%;
        max-height: 700px;
        background: rgba(255, 255, 255, 0.6);
        backdrop-filter: blur(20px);
        -webkit-backdrop-filter: blur(20px);
        border: 1px solid rgba(255, 255, 255, 0.8);
        border-radius: 24px;
        box-shadow: 0 20px 40px rgba(0,0,0,0.05);
        overflow: hidden;
        display: flex;
        align-items: center;
        justify-content: center;
    }

    /* ADDED: Styles for the Chart Header */
    .chart-header {
        position: absolute;
        top: 2rem;
        left: 2rem;
        z-index: 10;
        pointer-events: none; /* Allows clicking through to chart if needed */
    }

    .chart-header h2 {
        font-family: "Bookmania", "Georgia", serif;
        font-size: 1.8rem;
        margin: 0;
        color: #333;
        line-height: 1.2;
    }

    .chart-header p {
        font-family: "Inter", sans-serif;
        font-size: 0.9rem;
        margin: 0.3rem 0 0 0;
        color: #666;
    }

    #observablehq-chart {
        width: 100%;
        height: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 2rem;
    }

    /* Annotations (Left Pane Labels) */
    .annotations-layer {
        position: absolute;
        top: 0; left: 0; width: 100%; height: 100%;
        pointer-events: none;
        z-index: 20;
    }

    .annotation-box {
        position: absolute;
        background: rgba(255, 255, 255, 0.95);
        padding: 0.8rem 1.2rem;
        border-radius: 12px;
        border: 1px solid rgba(0,0,0,0.1);
        box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
        font-family: "Inter", sans-serif;
        font-size: 0.95rem;
        color: #333;
        text-align: left;
        opacity: 0;
        transform: translate(-50%, -40%) scale(0.95);
        transition: opacity 0.4s ease, transform 0.4s ease;
        pointer-events: none;
        max-width: 250px;
    }

    .annotation-box.visible { opacity: 1; transform: translate(-50%, -60%) scale(1); }

    .annotation-box::after {
        content: '';
        position: absolute;
        bottom: -6px;
        left: 50%;
        transform: translateX(-50%) rotate(45deg);
        width: 12px;
        height: 12px;
        background: white;
        border-bottom: 1px solid rgba(0,0,0,0.1);
        border-right: 1px solid rgba(0,0,0,0.1);
    }

    /* --- Right Pane (Text & Images) --- */
    .scroll-pane {
        flex: 1;
        padding-bottom: 50vh;
    }

    .passage {
        min-height: 80vh;
        display: flex;
        align-items: center;
        justify-content: center;
    }

    /* --- REDESIGNED CARD (Image Header) --- */
    .passage-card {
        width: 100%;
        max-width: 500px;
        display: flex;
        flex-direction: column;
        border-radius: 20px;
        overflow: hidden;
        background: rgba(255,255,255,0.4);
        border: 1px solid rgba(255,255,255,0.4);
        opacity: 0.5;
        transition: all 0.5s cubic-bezier(0.25, 1, 0.5, 1);
        transform: scale(0.95);
    }

    .passage-card.active {
        opacity: 1;
        transform: scale(1);
        background: rgba(255,255,255,0.85);
        box-shadow: 0 20px 40px rgba(0,0,0,0.1);
        border: 1px solid #e56d7c;
    }

    .card-header-img {
        width: 100%;
        height: 220px;
        position: relative;
        background: #eee;
        overflow: hidden;
    }

    .card-header-img img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        /* I removed the default object-position here so the inline style takes over */
        filter: grayscale(100%);
        transition: filter 0.5s ease, transform 0.8s ease;
    }

    .passage-card.active .card-header-img img {
        filter: grayscale(0%);
        transform: scale(1.05);
    }

    .card-body {
        padding: 2rem;
    }
    
    .passage-card p {
        font-family: "Bookmania", "Georgia", serif;
        font-size: 1.2rem;
        line-height: 1.6;
        color: #222;
        margin: 0;
    }

    /* --- Mobile Responsive --- */
    @media (max-width: 900px) {
        .scrolly-wrapper {
            flex-direction: column;
            gap: 2rem;
            padding: 2rem 1rem;
        }

        .sticky-pane {
            position: relative;
            top: 0;
            width: 100%;
            height: 60vh;
            flex: none;
            z-index: 50;
        }

        .scroll-pane {
            width: 100%;
            padding-bottom: 10vh;
        }

        .passage {
            min-height: 50vh;
        }
        
        .passage-card {
            opacity: 1;
            transform: scale(1);
            background: rgba(255,255,255,0.7);
        }
        
        .card-header-img {
            height: 180px;
        }

        .glass-card {
            overflow: visible;
        }
    }
</style>