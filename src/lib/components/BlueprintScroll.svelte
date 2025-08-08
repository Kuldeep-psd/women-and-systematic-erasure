<script>
  import { onMount } from 'svelte';
  import { gsap } from 'gsap';
  import { ScrollTrigger } from 'gsap/dist/ScrollTrigger.js';

  let main;
  let scrollyContainer;
  let horizontalScroller;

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
    {
      id: 'a',
      title: 'Crash Test Dummy',
      svg: CrashTestDummy,
      annotations: [
        {
          text: "Standard crash test dummies are modeled on a 1970s 50th-percentile male body.",
          position: { top: '20%', left: '55%' }
        },
        {
          text: "The 'female' dummy is just a scaled-down male model — ignores female anatomy and biomechanics.",
          position: { top: '50%', left: '5%' }
        },
        {
          text: "Women are 73% more likely to be seriously injured in frontal crashes; head, neck, chest and leg injury rates are significantly higher.",
          position: { top: '75%', left: '50%' }
        },
      ]
    },
    {
      id: 'b',
      title: 'The Doctor’s Office',
      svg: DoctorsOffice,
      annotations: [
        {
          text: "'Reference Man' in medical research is a 20–30 year old, 70 kg white male.",
          position: { top: '15%', left: '10%' }
        },
        {
          text: "Drug dosages often tested mostly on men — women are more likely to be overmedicated and suffer side effects.",
          position: { top: '60%', left: '60%' }
        },
        {
          text: "Heart attack symptoms in women often differ, leading to missed diagnoses — known as 'Yentl syndrome'.",
          position: { top: '80%', left: '20%' }
        }
      ]
    },
    {
      id: 'c',
      title: 'The PPE Kit',
      svg: PpeKit,
      annotations: [
        {
          text: "Most PPE is designed to male body dimensions — fit issues are common for women.",
          position: { top: '25%', left: '60%' }
        },
        {
          text: "N95 masks fit ~90% of men but only ~85% of women; poor fit reduces protection.",
          position: { top: '50%', left: '15%' }
        },
        {
          text: "41% of women report PPE fits poorly, forcing unsafe modifications or use.",
          position: { top: '70%', left: '60%' }
        }
      ]
    },
    {
      id: 'd',
      title: 'The Smartphone',
      svg: Smartphone,
      annotations: [
        {
          text: "Smartphone sizes have grown beyond comfortable one-handed use for smaller hands (often women).",
          position: { top: '20%', left: '5%' }
        },
        {
          text: "Voice recognition software is less accurate for female voices — trained mostly on male speech data.",
          position: { top: '65%', left: '55%' }
        }
      ]
    }
  ];

  onMount(() => {
    gsap.registerPlugin(ScrollTrigger);
    gsap.set(".annotation", { opacity: 0, y: 20 });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: scrollyContainer,
        pin: true,
        scrub: 1,
        end: () => "+=" + (scrollyContainer.offsetHeight * 15)
      }
    });

    tl.to(".main-title", { opacity: 0, duration: 0.5 });

    exhibits.forEach((exhibit, index) => {
      if (index > 0) {
        tl.to(horizontalScroller, {
          x: `-${25 * index}%`,
          ease: "none",
          duration: 2
        });
      }
      exhibit.annotations.forEach((_, annIndex) => {
        tl.to(`#exhibit-${exhibit.id}-ann-${annIndex}`, {
          opacity: 1,
          y: 0,
          ease: "power1.inOut",
          duration: 1
        });
      });
      if (index < exhibits.length - 1) {
        tl.to({}, { duration: 1 });
      }
    });

    tl.to(".exhibit-content, .exhibit-title-container", { opacity: 0, duration: 1 });

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  });
</script>


<main bind:this={main}>
  <section class="placeholder-section">
    <h1>Scroll Down to Begin</h1>
  </section>

  <div class="scrolly-container" bind:this={scrollyContainer}>
    <div class="grid-background"></div>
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

  <section class="placeholder-section">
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
    width: 100%;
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
    overflow: hidden;
    z-index: -1;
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
    width: 400%;
    display: flex;
    will-change: transform;
    position: relative;
    z-index: 1;
  }

  .exhibit-panel {
    height: 100%;
    width: 25%;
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
