<script>
    import { onMount } from "svelte";
    import gsap from "gsap";
    import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
    import RightsTimeline from "$lib/components/RightsTimeline.svelte";
    import ScrollyChart from "$lib/components/ScrollyChart.svelte";
    import BlueprintScroll from "$lib/components/BlueprintScroll.svelte";
    import Gallery from "$lib/components/Gallery.svelte";
    import FloatingBubbles from "$lib/components/FloatingBubbles.svelte";
    import { setupStoryBackdrop } from "$lib/story-backdrop.js";

    let page;
    let backdrop;

    onMount(() => {
        gsap.registerPlugin(ScrollTrigger);
        const media = gsap.matchMedia();
        let disposed = false;
        let refreshFrame;
        const refresh = () => {
            if (disposed) return;
            cancelAnimationFrame(refreshFrame);
            refreshFrame = requestAnimationFrame(() => {
                if (!disposed) {
                    ScrollTrigger.sort();
                    ScrollTrigger.refresh();
                }
            });
        };

        media.add("(prefers-reduced-motion: no-preference)", () => {
            gsap.set(page.querySelector(".final-section"), { background: "transparent" });
            gsap.to(".pudding-title", {
                opacity: 0,
                yPercent: -25,
                ease: "none",
                scrollTrigger: {
                    trigger: ".title-wrapper",
                    start: "top top",
                    end: "bottom 20%",
                    scrub: true,
                },
            });

            // These reading beats stay in document flow. Only the complete text
            // block moves; there is no pin, delayed reveal, or nested author tween.
            page.querySelectorAll(":scope > .story-section").forEach((section) => {
                const content = section.querySelector(".story-content");
                const travel = () => Math.min(window.innerHeight * 0.2, 180);
                gsap.fromTo(content, { y: travel }, {
                    y: () => -travel(),
                    ease: "none",
                    scrollTrigger: {
                        trigger: section,
                        start: "top bottom",
                        end: "bottom top",
                        scrub: true,
                        invalidateOnRefresh: true,
                    },
                });
            });
            return setupStoryBackdrop(page, backdrop);
        }, page);

        // Pin only when the complete introduction fits comfortably on screen.
        // Small windows and reduced-motion readers get the same content in normal flow.
        media.add("(min-width: 900px) and (min-height: 700px) and (prefers-reduced-motion: no-preference)", () => {
            const intro = page.querySelector(".scroll-section");
            const select = gsap.utils.selector(intro);
            const content = intro.querySelector(".scroll-viz-section");
            let introContext;
            let isPinned = false;
            let active = true;
            const updatePin = () => {
                if (!active) return;
                const styles = getComputedStyle(intro);
                const contentHeight = content.offsetHeight
                    + parseFloat(styles.paddingTop) + parseFloat(styles.paddingBottom);
                const fits = contentHeight <= window.innerHeight;
                if (fits === isPinned) return;
                introContext?.revert();
                isPinned = fits;
                if (fits) introContext = gsap.context(() => {
                    const introTl = gsap.timeline({
                        scrollTrigger: {
                            trigger: intro,
                            start: "top top",
                            end: () => `+=${window.innerHeight * 1.5}`,
                            scrub: true,
                            pin: true,
                            anticipatePin: 1,
                            invalidateOnRefresh: true,
                            refreshPriority: 10,
                        },
                    });

                    introTl
                        .fromTo(select(".intro-title"), { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.4 })
                        .fromTo(select(".intro-subtitle"), { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.4 }, "-=0.1")
                        .fromTo(select(".timeline-line"), { scaleX: 0 }, { scaleX: 1, duration: 1.6, ease: "none" })
                        .fromTo(select(".timeline-point-group"), { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.4, stagger: 0.35 }, "<")
                        .fromTo(select(".timeline-caption"), { opacity: 0 }, { opacity: 1, duration: 0.4 })
                        .to({}, { duration: 0.4 });
                }, intro);
                refresh();
            };
            updatePin();
            const observer = new ResizeObserver(updatePin);
            observer.observe(content);
            window.addEventListener("resize", updatePin);
            return () => {
                active = false;
                observer.disconnect();
                window.removeEventListener("resize", updatePin);
                introContext?.revert();
            };
        }, page);

        const pageObserver = new ResizeObserver(refresh);
        pageObserver.observe(page);
        refresh();
        document.fonts?.ready.then(refresh);
        window.addEventListener("load", refresh, { once: true });

        return () => {
            disposed = true;
            cancelAnimationFrame(refreshFrame);
            pageObserver.disconnect();
            window.removeEventListener("load", refresh);
            media.revert();
        };
    });
</script>

<svelte:head>
    <title>Women and Systematic Erasure</title>
    <meta name="description" content="An interactive visual essay on women's contributions, the male default, and systematic erasure." />
</svelte:head>

<div class="page-backdrop" bind:this={backdrop} aria-hidden="true"></div>
<main bind:this={page}>
    <section class="pudding-section">
        <div class="title-wrapper">
            <FloatingBubbles />
            <h1 class="pudding-title">
                Women and <br /> Systematic Erasure
            </h1>
        </div>
        <div class="disclosure-wrapper">
            <h3 class="disclosure-heading">Disclosure</h3>
            <p class="disclosure">
                I am a cisgender man. I do not speak for women or marginalized
                genders.
            </p>
            <br />
            <p class="disclosure">
                I am a designer and human who witnessed centuries of patterns in
                the data—patterns of denial, theft, exclusion. This project is
                an attempt to document those patterns with care.
            </p>
            <br />
            <p class="disclosure">
                I have tried to decenter myself entirely from the story, and if
                I have failed in any way and anything feels inaccurate,
                insensitive, or incomplete—I invite your feedback.
            </p>
            <br />
            <p class="disclosure">
                When I refer to 'men' or 'women', I refer to societally
                categorized roles based on the gender binary, which itself is a
                flawed construct.
            </p>
        </div>
    </section>

    <section class="scroll-section">
        <div class="scroll-viz-section">
            <h2 class="intro-title reveal-text">
                Introduction: The Male Default
            </h2>
            <p class="intro-subtitle reveal-text">
                The accepted timeline of human progress
            </p>
            <div class="visual-timeline-wrapper">
                <div class="timeline-line"></div>
                <div class="timeline-point-group point-1">
                    <p class="timeline-label">Renaissance</p>
                    <div class="timeline-point"></div>
                </div>
                <div class="timeline-point-group point-2">
                    <p class="timeline-label">
                        Scientific Revolution & Enlightenment
                    </p>
                    <div class="timeline-point"></div>
                </div>
                <div class="timeline-point-group point-3">
                    <p class="timeline-label">Industrial Revolution</p>
                    <div class="timeline-point"></div>
                </div>
                <div class="timeline-point-group point-4">
                    <p class="timeline-label">Digital Age</p>
                    <div class="timeline-point"></div>
                </div>
            </div>

            <p class="intro-subtitle reveal-text">
                is taught globally as the canonical story of modern human
                civilization.
            </p>
            <p class="timeline-caption reveal-text">
                — Based on definitions from Wikipedia’s History of Western
                civilization, Timelines of Modern History, and Britannica’s
                History of Science
            </p>
        </div>
    </section>

    <section class="story-section">
        <blockquote class="quote reveal story-content">But, is it really?</blockquote>
    </section>

    <section class="story-section">
        <blockquote class="quote reveal story-content">
            “Representation of the world, like the world itself, is the work of<br
            />
            men; they describe it from their own point of view, which they<br />
            confuse with absolute truth.”
            <footer class="quote-author reveal">
                — Simone de Beauvoir, The Second Sex
            </footer>
        </blockquote>
    </section>

    <section class="story-section">
        <blockquote class="quote reveal story-content">
            Let's take a relook at this timeline and see where Women, the other<br
            />
            half of the population were during this time...
        </blockquote>
    </section>

    <section>
        <RightsTimeline />
    </section>

    <section class="story-section">
        <div class="scroll-viz-section story-content">
            <h2 class="intro-title reveal-text">Myth of Meritocracy</h2>
            <p class="intro-subtitle reveal-text">
                <span class="highlight"> Matilda Effect</span>, a term coined by
                Margaret Rossiter, refers to bias against acknowledging the
                achievements of women scientists and inventors whose work is
                attributed to their male colleagues.
            </p>
        </div>
    </section>

    <section class="component-section">
        <ScrollyChart />
    </section>

    <section class="story-section">
        <blockquote class="quote reveal story-content">
            Women were always there.<br />
            They were just written out of the story.
        </blockquote>
    </section>

    <section class="story-section">
        <blockquote class="quote reveal story-content">
            Erasure is not a bug;<br />
            it's a feature of a system that defaults to male authority and genius.
        </blockquote>
    </section>

    <!-- <section>
        <blockquote class="quote reveal">
            But it’s not just individuals of course, entire industries have been <br
            />co-opted when it suited the men and were considered lucrative.
        </blockquote>
    </section>

    <section>
        <div class="scroll-viz-section">
            <h2>Co-opted Industries</h2>
        </div>
    </section> -->

    <section class="story-section">
        <div class="chapter-intro story-content">
            <h2>The Blueprint: A World Designed Against You</h2>
            <p>
                The Male Default is not just in our history books. It's in the
                world around you. The whole world has been designed on the male
                default.
            </p>
        </div>
    </section>

    <section class="component-section">
        <BlueprintScroll />
    </section>

    <!-- <section>
        <div class="scroll-viz-section">
            <h2>The Price of this Default</h2>
        </div>
    </section>

    <section>
        <Awards />
    </section> -->

    <section id="gallery" class="story-section">
        <div class="chapter-intro gallery-intro story-content">
            <h2 id="gallery-title">The Gallery of the Erased</h2>
        </div>
    </section>

    <section class="gallery-section" aria-labelledby="gallery-title">
        <Gallery />
    </section>

    <section class="final-section story-section">
        <blockquote class="quote reveal story-content">
            “I measure the progress of a community by the degree<br /> of
            progress which women have achieved.”
            <footer class="quote-author reveal">― Bhim Rao Ambedkar</footer>
        </blockquote>
    </section>
</main>

<style>
    .chapter-intro {
        max-width: 1000px;
        padding: clamp(0rem, 4vw, 5rem);
        text-align: center;
    }
    .gallery-intro h2 { margin: 0; }
    .page-backdrop {
        position: fixed;
        inset: 0;
        z-index: 0;
        background-color: #ffb7ce;
        opacity: 0;
        pointer-events: none;
    }
    main { position: relative; z-index: 1; width: 100%; }
    .gallery-section {
        display: block;
        padding: clamp(3rem, 7vw, 7rem) clamp(1rem, 3vw, 3rem);
        scroll-margin-top: 1rem;
    }
    .component-section {
        display: block;
        min-height: 0;
        padding: 0;
    }
    .highlight {
        font-weight: 700;
    }
    :global(body) {
        margin: 0;
        background: linear-gradient(to bottom, #ffb7ce, #fff9c4);
    }

    section {
        min-height: 100svh;
        display: flex;
        justify-content: center;
        align-items: center;
        width: 100%;
        padding: 2rem;
        box-sizing: border-box;
    }
    .pudding-section {
        height: auto;
        background: linear-gradient(to bottom, #e3f2fd, #ffb7ce);
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        text-align: center;
    }

    .title-wrapper {
        width: 100%;
        min-height: 100svh;
        justify-content: center;
        display: flex;
        align-items: center;
        overflow: hidden;
        position: relative;
    }

    .pudding-title {
        position: relative;
        z-index: 2;
        font-family: "antiquarian-scribe", sans-serif;
        font-size: clamp(2.7rem, 10vw, 8rem);
        line-height: 1.2;
        margin: 0;
    }

    .intro-subtitle {
        font-family: "bookmania", Georgia, serif;
        font-size: clamp(1.2rem, 2vw, 1.6rem);
        margin-top: 2rem;
    }

    .disclosure-wrapper {
        margin-top: 2rem;
        max-width: 80ch;
        padding-bottom: 5rem;
        margin: 0 auto;
    }

    .disclosure-heading {
        font-size: 2rem;
        font-family: "bookmania";
        font-weight: 300;
        font-style: italic;
        text-align: center;
        margin: 0 auto;
        padding: 1rem;
    }

    .disclosure {
        font-size: 1rem;
        font-family: "bookmania";
        font-weight: 300;
        font-style: italic;
        text-align: center;
        margin: 0 auto;
        letter-spacing: -0.01em;
    }

    .scroll-section {
        background-color: #ffb7ce;
        display: flex;
        justify-content: center;
        align-items: center;
    }

    .scroll-viz-section {
        max-width: 900px;
        width: 100%;
        padding: 2rem;
        text-align: center;
        color: #333;
    }

    .visual-timeline-wrapper {
        position: relative;
        display: grid;
        grid-template-columns: repeat(4, minmax(0, 1fr));
        gap: 1rem;
        align-items: stretch;
        width: 100%;
        margin: 2rem 0;
    }

    .timeline-line {
        position: absolute;
        height: 2px;
        background-color: #333;
        bottom: 5px;
        left: 12.5%;
        width: 75%;
        transform-origin: left center;
    }

    .timeline-point-group {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: flex-end;
        gap: 15px;
    }

    .timeline-label {
        font-family: "bookmania", serif;
        font-size: clamp(0.8rem, 2vw, 1rem);
        margin: 0;
        max-width: 20ch;
    }

    .timeline-point {
        width: 12px;
        height: 12px;
        background-color: #333;
        border-radius: 50%;
        flex-shrink: 0;
        z-index: 2;
    }

    .timeline-caption {
        margin-top: 2rem;
        font-style: italic;
        font-size: 0.8rem;
        color: #666;
        margin-top: 1rem;
        font-style: italic;
    }

    blockquote.quote {
        font-family: "bookmania", serif;
        font-style: italic;
        font-size: clamp(1.5rem, 4vw, 2rem);
        line-height: 1.6;
        max-width: 1000px;
        margin: 2rem 0;
        text-align: center;
    }

    .quote-author {
        display: block;
        text-align: right;
        margin-top: 1rem;
        font-size: 1rem;
    }

    .final-section { background: linear-gradient(to bottom, #fff9c4, #ffb7ce); }

    h2 {
        font-family: "lores-22-serif", sans-serif;
        font-weight: 700;
        font-style: normal;
        font-size: clamp(2.5rem, 6vw, 4rem);
        margin-bottom: 1rem;
        color: #974557;
    }
    p {
        font-size: clamp(1rem, 2.5vw, 1.2rem);
        line-height: 1.7;
    }
    @media (max-width: 600px) {
        section { padding: 2rem 1.25rem; }
        .scroll-viz-section { padding: 1rem 0; }
        .pudding-section { padding-top: 0; }
        .disclosure-wrapper { padding-bottom: 2rem; }
        .visual-timeline-wrapper { gap: 0.5rem; }
        .timeline-label { font-size: 0.8rem; line-height: 1.5; }
        h2 { font-size: clamp(2rem, 8vw, 2.8rem); overflow-wrap: break-word; }
        blockquote.quote { font-size: 1.4rem; }
        blockquote br { display: none; }
        .quote-author { text-align: center; }
    }
</style>
