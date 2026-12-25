<script>
    import { onMount } from "svelte";
    import gsap from "gsap";
    import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
    import NobelChart from "./NobelChart.svelte";
    import source from "$lib/data/nobel-source.json";

    let activeAnnotation = 0;
    let mainContainer;

    const passages = [
        {
            name: "Lise Meitner",
            year: 1938,
            image: "/assets/Lise.jpg",
            imgPosition: "center 25%",
            claims: [
                { text: "In December 1938, Meitner and Otto Frisch explained Hahn and Strassmann’s results as the splitting of an atomic nucleus: nuclear fission. Their paper followed in 1939.", sourceIds: [1] },
                { text: "The 1944 Nobel Prize in Chemistry went to Otto Hahn alone; Meitner did not share it.", sourceIds: [2] }
            ],
            sources: [
                { id: 1, publisher: "American Physical Society", label: "Discovery of nuclear fission", title: "December 1938: Discovery of Nuclear Fission", url: "https://www.aps.org/apsnews/2007/12/december-1938-discovery-nuclear-fission" },
                { id: 2, publisher: "NobelPrize.org", label: "Chemistry, 1944", title: "The Nobel Prize in Chemistry 1944", url: "https://www.nobelprize.org/prizes/chemistry/1944/summary/" }
            ]
        },
        {
            name: "Rosalind Franklin",
            year: 1953,
            image: "/assets/Rosa.jpg",
            imgPosition: "center 40%",
            claims: [
                { text: "Franklin and Raymond Gosling’s DNA X-ray work, including Photograph 51, provided key evidence for the double-helix model published in 1953. Franklin died in 1958.", sourceIds: [1] },
                { text: "The 1962 Nobel Prize in Physiology or Medicine went to Watson, Crick, and Wilkins; she did not share in the prize.", sourceIds: [2] }
            ],
            sources: [
                { id: 1, publisher: "King’s College London", label: "Franklin’s life and research", title: "Rosalind Franklin", url: "https://www.kcl.ac.uk/people/rosalind-franklin" },
                { id: 2, publisher: "NobelPrize.org", label: "Medicine, 1962", title: "The Nobel Prize in Physiology or Medicine 1962", url: "https://www.nobelprize.org/prizes/medicine/1962/summary/" }
            ]
        },
        {
            name: "Chien-Shiung Wu",
            year: 1956,
            image: "/assets/Wu.jpg",
            imgPosition: "center 10%",
            claims: [
                { text: "Wu and her National Bureau of Standards colleagues demonstrated parity violation in experiments conducted in late 1956 and published in 1957.", sourceIds: [1] },
                { text: "The 1957 Nobel Prize in Physics went to Tsung-Dao Lee and Chen-Ning Yang for their theoretical work. Wu and the experimental team did not share the prize.", sourceIds: [2] }
            ],
            sources: [
                { id: 1, publisher: "NIST", label: "Wu’s parity experiment", title: "A ‘Forever’ Stamp and a Discovery That Changed Physics Forever", url: "https://www.nist.gov/blogs/taking-measure/forever-stamp-and-discovery-changed-physics-forever" },
                { id: 2, publisher: "NobelPrize.org", label: "Physics, 1957", title: "The Nobel Prize in Physics 1957: Award ceremony speech", url: "https://www.nobelprize.org/prizes/physics/1957/ceremony-speech/" }
            ]
        },
        {
            name: "Jocelyn Bell Burnell",
            year: 1967,
            image: "/assets/Burnell.jpg",
            imgPosition: "center 40%",
            claims: [
                { text: "Bell Burnell discovered pulsars in 1967 while a PhD student at Cambridge.", sourceIds: [1] },
                { text: "The 1974 Nobel Prize in Physics recognized Antony Hewish’s role in the discovery of pulsars and Martin Ryle’s work in radio astronomy. Bell Burnell was not among its recipients.", sourceIds: [2] }
            ],
            sources: [
                { id: 1, publisher: "University of Cambridge", label: "The discovery of pulsars", title: "Journeys of discovery: Jocelyn Bell Burnell and pulsars", url: "https://www.cam.ac.uk/stories/journeysofdiscovery-pulsars" },
                { id: 2, publisher: "NobelPrize.org", label: "Physics, 1974", title: "The Nobel Prize in Physics 1974", url: "https://www.nobelprize.org/prizes/physics/1974/summary/" }
            ]
        }
    ];

    onMount(() => {
        gsap.registerPlugin(ScrollTrigger);
        const context = gsap.context(() => {
            const passageElements = [...mainContainer.querySelectorAll(".passage")];
            const updateActive = () => {
                const midpoint = window.innerHeight / 2;
                const index = passageElements.findIndex(passage =>
                    passage.getBoundingClientRect().bottom > midpoint
                );
                activeAnnotation = index < 0 ? passages.length - 1 : index;
            };
            ScrollTrigger.create({
                trigger: mainContainer,
                start: "top bottom",
                end: "bottom top",
                onUpdate: updateActive,
                onRefresh: updateActive,
            });
            updateActive();
        }, mainContainer);
        return () => context.revert();
    });
</script>

<section class="scrolly-wrapper" id="nobel-gap" aria-labelledby="nobel-title" bind:this={mainContainer}>
    <div class="sticky-pane">
        <div class="chart-panel">
            <header class="chart-header">
                <h2 id="nobel-title">The Nobel Gap</h2>
                <p>Cumulative Nobel awards by gender · 1901–2020</p>
            </header>
            <div class="chart-area">
                <NobelChart activeIndex={activeAnnotation} />
            </div>
            <p class="chart-source">
                <a href={source.url} target="_blank" rel="noreferrer" title={source.title}>Source: NobelPrize.org</a>
                <span>Peace Prize excluded. Repeat recipients count once per award.</span>
            </p>
        </div>
    </div>

    <div class="scroll-pane">
        {#each passages as passage, i}
            <div class="passage" data-index={i}>
                <article class="passage-story" class:active={activeAnnotation === i} aria-labelledby="scientist-{i}">
                    <figure class="story-image">
                        <img
                            src={passage.image}
                            alt={`Portrait of ${passage.name}`}
                            loading="lazy"
                            decoding="async"
                            style:object-position={passage.imgPosition}
                        />
                    </figure>
                    <div class="story-copy">
                        <h3 id="scientist-{i}">{passage.name} <span>({passage.year})</span></h3>
                        <p>
                            {#each passage.claims as claim}
                                {claim.text}<span class="story-citations">
                                    {#each claim.sourceIds as id}
                                        {@const citation = passage.sources.find(item => item.id === id)}
                                        <a href={citation.url} target="_blank" rel="noreferrer" aria-label="{passage.name}, source {id}: {citation.title}">[{id}]</a>
                                    {/each}
                                </span>{" "}
                            {/each}
                        </p>
                        {#if passage.sources}
                            <ol class="story-sources" aria-label="Sources for {passage.name}">
                                {#each passage.sources as citation}
                                    <li>
                                        <span aria-hidden="true">[{citation.id}]</span>
                                        <a href={citation.url} target="_blank" rel="noreferrer" title={citation.title}>{citation.publisher} · {citation.label}</a>
                                    </li>
                                {/each}
                            </ol>
                        {/if}
                    </div>
                </article>
            </div>
        {/each}
    </div>
</section>

<style>
    .scrolly-wrapper {
        position: relative;
        display: flex;
        align-items: flex-start;
        max-width: 1400px;
        margin: 0 auto;
        padding: 4rem 2rem;
        gap: clamp(2rem, 5vw, 5rem);
        width: 100%;
        min-width: 0;
    }
    .sticky-pane {
        flex: 1.5;
        min-width: 0;
        position: sticky;
        top: 5svh;
        height: 90svh;
        display: flex;
        align-items: center;
    }
    .chart-panel {
        width: 100%;
        height: 100%;
        max-height: 760px;
        display: flex;
        flex-direction: column;
    }
    .chart-header { flex: none; padding-bottom: 1.5rem; }
    .chart-header h2 {
        font-family: "bookmania", Georgia, serif;
        font-size: clamp(1.8rem, 2.5vw, 2.2rem);
        margin: 0;
        color: #333;
        line-height: 1.25;
    }
    .chart-header p {
        font: 0.88rem/1.6 Arial, sans-serif;
        margin: 0.35rem 0 0;
        color: #66565f;
    }
    .chart-area { flex: 1; min-height: 0; width: 100%; }
    .chart-source {
        flex: none;
        display: flex;
        flex-wrap: wrap;
        gap: 0.2rem 0.7rem;
        font: 0.75rem/1.6 Arial, sans-serif;
        color: #66565f;
        margin: 2rem 0 0;
    }
    .chart-source a { color: #853c50; text-underline-offset: 3px; }
    .scroll-pane { flex: 1; min-width: 0; }
    .passage {
        min-height: 80svh;
        padding-block: 2rem;
        display: flex;
        align-items: center;
        justify-content: center;
    }
    .passage-story {
        width: 100%;
        max-width: 500px;
        opacity: 0.65;
        transition: opacity 240ms ease;
    }
    .passage-story.active { opacity: 1; }
    .story-image { width: 100%; aspect-ratio: 16 / 9; margin: 0 0 1.5rem; }
    .story-image img { display: block; width: 100%; height: 100%; object-fit: cover; border-radius: 6px; }
    .story-copy h3 {
        margin: 0 0 0.8rem;
        font: 700 clamp(1.2rem, 1.6vw, 1.5rem)/1.4 "bookmania", Georgia, serif;
        color: #333;
    }
    .story-copy h3 span { font-weight: 400; white-space: nowrap; }
    .story-copy p {
        margin: 0;
        font: 1.05rem/1.8 "bookmania", Georgia, serif;
        color: #333;
    }
    .story-citations { white-space: nowrap; }
    .story-citations a {
        display: inline-block;
        margin-left: 0.3rem;
        padding-inline: 0.1rem;
        color: #853c50;
        font: 600 0.75rem/1.5 Arial, sans-serif;
        vertical-align: super;
        text-decoration: none;
    }
    .story-sources {
        display: grid;
        gap: 0.35rem;
        margin: 1.1rem 0 0;
        padding: 0;
        list-style: none;
        font: 0.75rem/1.6 Arial, sans-serif;
        color: #66565f;
    }
    .story-sources li { display: flex; align-items: baseline; gap: 0.4rem; }
    .story-sources li > span { flex: none; }
    .story-sources a { color: inherit; text-underline-offset: 3px; }
    .story-citations a:hover, .story-sources a:hover { color: #853c50; text-decoration: underline; }
    .story-citations a:focus-visible, .story-sources a:focus-visible {
        outline: 2px solid #853c50;
        outline-offset: 3px;
        border-radius: 2px;
    }
    @media (max-width: 900px) {
        .scrolly-wrapper { flex-direction: column; gap: 2rem; padding: 2rem 1.25rem; }
        .sticky-pane { position: relative; top: auto; width: 100%; height: auto; flex: none; }
        .chart-panel { height: auto; max-height: none; }
        .chart-area { flex: none; height: clamp(340px, 58vw, 430px); }
        .chart-header { padding-bottom: 1rem; }
        .chart-source { font-size: 0.72rem; }
        .scroll-pane { width: 100%; }
        .passage { min-height: 0; padding-block: 1.5rem; }
        .passage-story { opacity: 1; }
        .story-copy p { font-size: 1rem; }
    }
    @media (min-width: 901px) and (max-height: 740px) {
        .sticky-pane { position: relative; top: auto; height: auto; }
        .chart-panel { height: 580px; max-height: none; }
    }
    @media (prefers-reduced-motion: reduce) {
        .passage-story { opacity: 1; transition: none; }
    }
</style>
