<script>
  import { onMount } from 'svelte';
  import { gsap } from 'gsap';
  import { ScrollTrigger } from 'gsap/dist/ScrollTrigger.js';

  let main;
  let scrollyContainer;
  let horizontalScroller;

  // --- SVGs as Svelte Components ---
  // You can replace these with your actual SVG components or inline SVGs.

  const CrashTestDummy = `
    <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="1.5">
      <circle cx="50" cy="20" r="10" />
      <path d="M50 30 V 60" />
      <path d="M35 40 L 50 50 L 65 40" />
      <path d="M50 60 L 40 85" />
      <path d="M50 60 L 60 85" />
    </svg>
  `;

  const DoctorsOffice = `
    <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="1.5">
      <rect x="20" y="40" width="60" height="40" />
      <path d="M30 40 V 30 H 70 V 40" />
      <path d="M45 60 H 55" />
      <path d="M45 70 H 55" />
      <path d="M20 20 L 80 20" />
      <path d="M50 20 V 10" />
    </svg>
  `;

  const PpeKit = `
    <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="1.5">
      <path d="M25,50 a25,25 0 1,1 50,0 V 80 H 25 Z" />
      <rect x="35" y="55" width="30" height="15" rx="5" />
      <path d="M50 30 V 20" />
      <path d="M40 20 H 60" />
    </svg>
  `;

  const Smartphone = `
    <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="1.5">
      <rect x="30" y="15" width="40" height="70" rx="5" />
      <line x1="40" y1="22" x2="60" y2="22" stroke-width="2" />
      <circle cx="50" cy="80" r="2" fill="currentColor" />
    </svg>
  `;

  const exhibits = [
    { id: 'a', title: 'Crash Test Dummy', svg: CrashTestDummy, annotations: [
      { text: "Standard crash test dummies are based on the 50th percentile male body from the 1970s.", position: { top: '20%', left: '55%' } },
      { text: "This means they don't accurately represent female bodies, leading to higher injury rates for women in car crashes.", position: { top: '50%', left: '5%' } },
      { text: "Women are 73% more likely to be seriously injured in a frontal car crash.", position: { top: '75%', left: '50%' } },
    ]},
    { id: 'b', title: 'The Doctor’s Office', svg: DoctorsOffice, annotations: [
        { text: "Medical reference models, like 'Reference Man', are based on a 20-30 year old, 70kg white male.", position: { top: '15%', left: '10%' } },
        { text: "Dosages and symptoms are often calibrated to this male standard, potentially leading to misdiagnosis or incorrect treatment for others.", position: { top: '60%', left: '60%' } },
    ]},
    { id: 'c', title: 'The PPE Kit', svg: PpeKit, annotations: [
        { text: "Personal Protective Equipment (PPE) is often designed using male anthropometric data.", position: { top: '25%', left: '60%' } },
        { text: "Ill-fitting masks, gowns, and gloves can leave female healthcare workers dangerously exposed.", position: { top: '70%', left: '15%' } },
    ]},
    { id: 'd', title: 'The Smartphone', svg: Smartphone, annotations: [
        { text: "The average smartphone size has grown, making them difficult for people with smaller hands (often women) to use one-handed.", position: { top: '20%', left: '5%' } },
        { text: "Voice recognition software is often more accurate for male voices, as it's trained on larger datasets of male speech.", position: { top: '65%', left: '55%' } },
    ]}
  ];


  onMount(() => {
    gsap.registerPlugin(ScrollTrigger);

    // Set initial states for annotations (invisible)
    gsap.set(".annotation", { opacity: 0, y: 20 });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: scrollyContainer,
        pin: true,
        scrub: 1, // Smoothly ties animation to scroll
        // Set a more predictable end point. 15 * vh gives plenty of scroll distance.
        end: () => "+=" + (scrollyContainer.offsetHeight * 15) 
      }
    });

    // Animate the main title fading out
    tl.to(".main-title", { opacity: 0, duration: 0.5 });

    exhibits.forEach((exhibit, index) => {
      // --- HORIZONTAL SCROLL ---
      // Don't scroll for the first item
      if (index > 0) {
        tl.to(horizontalScroller, {
          // *** FIX: Use percentage of a single panel (25%) not the whole scroller (100%) ***
          x: `-${25 * index}%`,
          ease: "none",
          duration: 2 // Duration controls how much "scroll space" the transition takes
        });
      }

      // --- VERTICAL ANNOTATIONS ---
      exhibit.annotations.forEach((_, annIndex) => {
        tl.to(`#exhibit-${exhibit.id}-ann-${annIndex}`, {
          opacity: 1,
          y: 0,
          ease: "power1.inOut",
          duration: 1 // Duration controls the "vertical scroll" feel
        });
      });

       // Add a pause after the last annotation before the next horizontal scroll
      if (index < exhibits.length - 1) {
         tl.to({}, {duration: 1}); // Empty tween for a pause
      }
    });

    // Fade out the last exhibit at the end
    tl.to(".exhibit-content, .exhibit-title-container", { opacity: 0, duration: 1 });


    return () => {
      // Kill all ScrollTriggers on component unmount to prevent memory leaks
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  });
</script>

<main bind:this={main}>
  <!-- This is a placeholder for content before your scrolly section -->
  <section class="placeholder-section">
    <h1>Scroll Down to Begin</h1>
  </section>

  <div class="scrolly-container" bind:this={scrollyContainer}>
    <div class="grid-background"></div>
    <div class="main-title">
        <h2>Designed for Men</h2>
        <p>A look at everyday objects through the lens of gender data gaps.</p>
    </div>
    <div class="horizontal-scroller" bind:this={horizontalScroller}>
      {#each exhibits as exhibit, i}
        <section class="exhibit-panel" id="exhibit-panel-{exhibit.id}">
          <div class="exhibit-content">
            <div class="exhibit-title-container">
              <span class="exhibit-id">Exhibit {exhibit.id.toUpperCase()}</span>
              <h3 class="exhibit-title">{exhibit.title}</h3>
            </div>
            <div class="svg-container">
              {@html exhibit.svg}
            </div>
            {#each exhibit.annotations as annotation, j}
              <div class="annotation" id="exhibit-{exhibit.id}-ann-{j}" style="top: {annotation.position.top}; left: {annotation.position.left};">
                <p>{annotation.text}</p>
              </div>
            {/each}
          </div>
        </section>
      {/each}
    </div>
  </div>

  <!-- This is a placeholder for content after your scrolly section -->
  <section class="placeholder-section">
    <h1>End of Scrolly Section</h1>
  </section>
</main>

<style>
  :root {
    --grid-line: rgba(52, 144, 220, 0.15);
    --blueprint-stroke: #64ffda;
    --blueprint-text: "black";
    --blueprint-highlight: pink;
  }

  main {
    background-color: var(--blueprint-bg);
    color: var(--blueprint-text);
    font-family: 'SF Mono', 'Fira Code', 'Fira Mono', 'Roboto Mono', monospace;
  }

  .placeholder-section {
    height: 100vh;
    display: flex;
    justify-content: center;
    align-items: center;
    text-align: center;
    flex-direction: column;
  }

  .scrolly-container {
    position: relative;
    height: 100vh;
    width: 100%;
    overflow: hidden; /* This is crucial for pinning */
  }

  .grid-background {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-image:
      linear-gradient(to right, var(--grid-line) 1px, transparent 1px),
      linear-gradient(to bottom, var(--grid-line) 1px, transparent 1px);
    background-size: 40px 40px;
    z-index: 0;
  }
  
  .main-title {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    text-align: center;
    z-index: 15;
    color: var(--blueprint-text);
  }

  .main-title h2 {
    font-size: clamp(2rem, 5vw, 4rem);
    color: var(--blueprint-highlight);
    margin-bottom: 0.5rem;
  }

  .horizontal-scroller {
    height: 100%;
    width: 400%; /* 100% for each of the 4 exhibits */
    display: flex;
    will-change: transform; /* Performance optimization */
    position: relative;
    z-index: 1;
  }

  .exhibit-panel {
    height: 100%;
    width: 25%; /* Each panel takes up 1/4 of the horizontal scroller */
    position: relative;
    display: flex;
    justify-content: center;
    align-items: center;
  }

  .exhibit-content {
    position: relative;
    width: 90%;
    max-width: 1200px;
    height: 90%;
    max-height: 800px;
    border: 1px solid var(--grid-line);
  }

  .exhibit-title-container {
    position: absolute;
    top: 2rem;
    left: 2rem;
    z-index: 10;
  }

  .exhibit-id {
    font-size: 1rem;
    color: var(--blueprint-highlight);
    display: block;
  }

  .exhibit-title {
    font-size: clamp(1.5rem, 4vw, 2.5rem);
    margin: 0;
  }

  .svg-container {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 40%;
    max-width: 400px;
    color: var(--blueprint-stroke);
    opacity: 0.8;
  }

  .annotation {
    position: absolute;
    background-color: rgba(10, 25, 47, 0.8);
    border: 1px solid var(--grid-line);
    padding: 1rem;
    border-radius: 4px;
    max-width: 250px;
    font-size: 0.9rem;
    line-height: 1.5;
    will-change: opacity, transform; /* Performance optimization */
    backdrop-filter: blur(4px);
  }

  .annotation::before {
      content: '';
      position: absolute;
      width: 20px;
      height: 1px;
      background: var(--blueprint-highlight);
      top: 50%;
      left: -21px;
  }
</style>
