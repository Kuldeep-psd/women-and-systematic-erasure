<script>
    import { onMount } from "svelte";
    import gsap from "gsap";
    import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
    import Lenis from "@studio-freight/lenis";
    import RightsTimeline from "$lib/components/RightsTimeline.svelte";
    import ScrollyChart from "$lib/components/ScrollyChart.svelte";
    import BlueprintScroll from "$lib/components/BlueprintScroll.svelte";
    import Awards from "$lib/components/Awards.svelte";
    import Gallery from "$lib/components/Gallery.svelte";
    import FloatingBubbles from "$lib/components/FloatingBubbles.svelte";

    onMount(() => {
        gsap.registerPlugin(ScrollTrigger);
        const lenis = new Lenis();

        function raf(time) {
            lenis.raf(time);
            requestAnimationFrame(raf);
        }

        requestAnimationFrame(raf);
        lenis.on("scroll", ScrollTrigger.update);

        gsap.ticker.add((time) => {
            lenis.raf(time * 1000);
        });

        gsap.ticker.lagSmoothing(0);

        gsap.to(".pudding-title", {
            opacity: 0,
            yPercent: -50,
            ease: "power1.in",
            scrollTrigger: {
                trigger: ".pudding-section",
                start: "top top",
                end: "bottom center",
                scrub: true,
            },
        });

        const introTl = gsap.timeline({
            scrollTrigger: {
                trigger: ".scroll-section",
                start: "top top",
                end: "+=2000",
                scrub: true,
                pin: true,
            },
        });

        introTl
            .to(".intro-title", { opacity: 1, y: 0, duration: 0.5 })
            .to(".intro-subtitle", { opacity: 1, y: 0, duration: 0.5 }, "-=0.2")

            .to(
                ".timeline-line",
                { width: "100%", duration: 2, ease: "power1.inOut" },
                "+=0.5",
            )
            .to(
                ".point-1 .timeline-point, .point-1 .timeline-label",
                { opacity: 1, scale: 1, y: 0, duration: 0.4, stagger: 0.1 },
                "-=2.0",
            )
            .to(
                ".point-2 .timeline-point, .point-2 .timeline-label",
                { opacity: 1, scale: 1, y: 0, duration: 0.4, stagger: 0.1 },
                "-=1.5",
            )
            .to(
                ".point-3 .timeline-point, .point-3 .timeline-label",
                { opacity: 1, scale: 1, y: 0, duration: 0.4, stagger: 0.1 },
                "-=1.0",
            )
            .to(
                ".point-4 .timeline-point, .point-4 .timeline-label",
                { opacity: 1, scale: 1, y: 0, duration: 0.4, stagger: 0.1 },
                "-=0.5",
            )
            .to(".timeline-caption", { opacity: 1, y: 0, duration: 1 }, "+=0.2")
            .to(".footnote", { opacity: 1, y: 0, duration: 1 }, "<")
            .to(".question", { opacity: 1, y: 0, duration: 1 }, "+=0.5")
            .to(".quote", { opacity: 1, y: 0, duration: 1.5 }, "+=0.5")
            .to(".quote-author", { opacity: 1, y: 0, duration: 1 }, "-=0.5")
            .to(".relook-text", { opacity: 1, y: 0, duration: 1 }, "+=0.5");

        const TimelineChart = gsap.timeline({
            scrollTrigger: {
                pin: true,
            },
        });

        return () => {
            ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
            lenis.destroy();
        };
    });
</script>

<main>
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

    <section>
        <blockquote class="quote reveal">But, is it really?</blockquote>
    </section>

    <section>
        <blockquote class="quote reveal">
            “Representation of the world, like the world itself, is the work of<br
            />
            men; they describe it from their own point of view, which they<br />
            confuse with absolute truth.”
            <footer class="quote-author reveal">
                — Simone de Beauvoir, The Second Sex
            </footer>
        </blockquote>
    </section>

    <section>
        <blockquote class="quote reveal">
            Let's take a relook at this timeline and see where Women, the other<br
            />
            half of the population were during this time...
        </blockquote>
    </section>

    <section>
        <RightsTimeline />
    </section>

    <section>
        <div class="scroll-viz-section">
            <h2 class="intro-title reveal-text">Myth of Meritocracy</h2>
            <p class="intro-subtitle reveal-text">
                <span class="highlight"> Matilda Effect</span>, a term coined by
                Margaret Rossiter, refers to bias against acknowledging the
                achievements of women scientists and inventors whose work is
                attributed to their male colleagues.
            </p>
        </div>
    </section>

    <section>
            <ScrollyChart />
    </section>

    <section>
        <blockquote class="quote reveal">
            Women were always there.<br />
            They were just written out of the story.
        </blockquote>
    </section>

    <section>
        <blockquote class="quote reveal">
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

    <section>
        <div class="new">
            <h2>The Blueprint: A World Designed Against You</h2>
            <p>
                The Male Default is not just in our history books. It's in the
                world around you. The whole world has been designed on the male
                default.
            </p>
        </div>
    </section>

    <section>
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

    <section>
        <div class="scroll-viz-section">
            <h2 class="intro-title reveal-text">The Gallery of the Erased</h2>
            <Gallery />
        </div>
    </section>

    <section class="final-section">
        <blockquote class="quote reveal">
            “I measure the progress of a community by the degree<br /> of
            progress which women have achieved.”
            <footer class="quote-author reveal">― Bhim Rao Ambedkar</footer>
        </blockquote>
    </section>
</main>

<style>
    .new {
 z-index: 10;
 backdrop-filter: blur(10px);
 padding: 5rem;
 text-align: center;
    }
    .highlight {
        font-weight: 700;
    }
    :global(body) {
        margin: 0;
        background: linear-gradient(to bottom, #ffb7ce, #fff9c4);
    }

    section {
        min-height: 100vh;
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
        min-height: 100vh;
        justify-content: center;
        display: flex;
        align-items: center;
        overflow: hidden;
        position: relative;
    }

    .pudding-title {
        font-family: "antiquarian-scribe", sans-serif;
        font-size: clamp(4rem, 12vw, 8rem);
        line-height: 1.2;
        margin: 0;
    }

    .intro-subtitle {
        font-family: "Bookmania", sans-serif;
        font-size: clamp(1.2rem, 2vw, 1.6rem);
        margin-top: 2rem;
        opacity: 0;
        transform: translateY(20px);
    }

    .disclosure-wrapper {
        margin-top: 2rem;
        transform: translateY(50px);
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
        width: 90%;
        padding: 2rem;
        text-align: center;
        color: #333;
    }

    .reveal-text {
        opacity: 0;
        transform: translateY(20px);
    }

    .visual-timeline-wrapper {
        position: relative;
        display: flex;
        justify-content: space-between;
        align-items: center;
        width: 100%;
    }

    .timeline-line {
        position: absolute;
        height: 2px;
        background-color: #333;
        top: 50%;
        left: 0;
        transform: translateY(35px);
        width: 0%;
    }

    .timeline-point-group {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 15px;
    }

    .timeline-label {
        font-family: "bookmania", serif;
        font-size: clamp(0.8rem, 2vw, 1rem);
        opacity: 0;
        transform: translateY(10px);
    }

    .timeline-point {
        width: 12px;
        height: 12px;
        background-color: #333;
        border-radius: 50%;
        transform: scale(0);
        opacity: 0;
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
        padding-left: 1.5rem;
        margin: 2rem 0;
        text-align: center;
    }

    .quote-author {
        display: block;
        text-align: right;
        margin-top: 1rem;
        font-size: 1rem;
    }

    .final-section {
        background: linear-gradient(to bottom, #fff9c4, #ffb7ce);
    }

    h2 {
        font-family: "lores-22-serif", sans-serif;
        font-weight: 700;
        font-style: normal;
        font-size: clamp(2.5rem, 6vw, 4rem);
        margin-bottom: 1rem;
        color: #b56576;
    }
    p {
        font-size: clamp(1rem, 2.5vw, 1.2rem);
        line-height: 1.7;
    }
</style>
