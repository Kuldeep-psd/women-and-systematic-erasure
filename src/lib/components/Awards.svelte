<script>
  import { onMount } from 'svelte';
  import { gsap } from 'gsap';
  import { ScrollTrigger } from 'gsap/dist/ScrollTrigger.js';

  let pinContainer;

  const awards = [
    { 
      id: 'nobel', 
      title: 'Nobel Prize', 
      text: 'Of the 623 Nobel laureates in science, only 23 are women.',
      percentage: 3.7 
    },
    { 
      id: 'turing', 
      title: 'Turing Award', 
      text: 'Only 2% of its recipients have been women.',
      percentage: 2
    },
    { 
      id: 'fields', 
      title: 'Fields Medal', 
      text: 'Just 1% of its winners have been women.',
      percentage: 1
    }
  ];

  onMount(() => {
    gsap.registerPlugin(ScrollTrigger);

    // --- GSAP Timeline ---
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: pinContainer, // The element that triggers the animation.
        pin: true,             // Pin the trigger element during the animation.
        start: "top top",      // Start when the top of the trigger hits the top of the viewport.
        end: "+=100%",          // The animation will complete over a scroll distance equal to the viewport height.
        scrub: 1,              // Smoothly link the animation progress to the scrollbar.
      }
    });

    // --- Animation Step ---
    // This loops through each award and creates an animation for its percentage slice.
    awards.forEach(award => {
      const slice = document.querySelector(`#slice-${award.id}`);
      if (!slice) return;

      // The circumference of the circle (2 * PI * R). Our radius is 45.
      const circumference = 2 * Math.PI * 45;
      
      // Calculate the end position for the stroke dash.
      const strokeDashOffsetEnd = circumference * (1 - award.percentage / 100);

      // Add the animation to the timeline.
      // We animate from the full circumference (invisible) to the calculated end position.
      // The "<" position parameter makes all animations start at the same time.
      tl.fromTo(slice, 
        { strokeDashoffset: circumference }, 
        { strokeDashoffset: strokeDashOffsetEnd, ease: "none" },
        "<" // Start at the same time as any previous animations on the timeline
      );
    });

    return () => {
      // Clean up all ScrollTriggers when the component is unmounted.
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  });
</script>

<main>
  <!-- Placeholder section to create scroll space -->
  <section class="placeholder">
    <h1>Scroll Down</h1>
  </section>

  <!-- This is the container that will be pinned -->
  <div class="pin-container" bind:this={pinContainer}>
    <div class="awards-grid">
      {#each awards as award}
        <div class="award-item">
          <div class="medal-graphic">
            <svg viewBox="0 0 100 100">
              <!-- The grey background of the medal -->
              <circle cx="50" cy="50" r="45" fill="none" stroke="#e5e7eb" stroke-width="10" />
              <!-- The purple animated slice -->
              <circle 
                class="award-slice" 
                id="slice-{award.id}"
                cx="50" cy="50" r="45" 
                fill="none" 
                stroke="#7c3aed" 
                stroke-width="10"
                stroke-linecap="round"
                stroke-dasharray="{2 * Math.PI * 45}"
                stroke-dashoffset="{2 * Math.PI * 45}"
                transform="rotate(-90 50 50)"
              />
            </svg>
          </div>
          <div class="award-text">
            <h2>{award.title}</h2>
            <p>{award.text}</p>
          </div>
        </div>
      {/each}
    </div>
  </div>

  <!-- Placeholder section to scroll to after the animation -->
  <section class="placeholder">
    <h1>End of Section</h1>
  </section>
</main>

<style>
  :root {
    --bg-color: #f0f0f0;
    --text-color: #333;
    --heading-color: #000;
    --slice-color: #7c3aed;
    --medal-bg-color: #e5e7eb; /* A lighter grey */
  }

  main {
    background-color: var(--bg-color);
    color: var(--text-color);
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji";
    margin: 0;
  }

  .placeholder {
    height: 100vh;
    display: flex;
    justify-content: center;
    align-items: center;
    text-align: center;
  }

  .pin-container {
    height: 100vh;
    width: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
    overflow: hidden;
  }

  .awards-grid {
    display: flex;
    justify-content: center;
    align-items: flex-start;
    gap: 5vw;
    width: 100%;
    max-width: 1200px;
    padding: 2rem;
  }

  .award-item {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
  }

  .medal-graphic {
    width: 100%;
    max-width: 200px;
    margin-bottom: 1.5rem;
  }
  
  .medal-graphic svg {
    width: 100%;
    height: auto;
  }

  .award-text h2 {
    color: var(--heading-color);
    font-size: clamp(1.2rem, 3vw, 1.75rem);
    font-weight: 600;
    margin-bottom: 0.5rem;
  }

  .award-text p {
    font-size: clamp(0.8rem, 2vw, 0.9rem);
    line-height: 1.5;
    max-width: 35ch;
    margin-left: auto;
    margin-right: auto;
  }

  /* Responsive layout for smaller screens */
  @media (max-width: 768px) {
    .awards-grid {
      flex-direction: column;
      align-items: center;
      gap: 2rem;
    }
  }
</style>
