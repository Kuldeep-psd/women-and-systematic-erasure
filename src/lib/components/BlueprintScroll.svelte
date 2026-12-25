<script>
  import { onMount } from 'svelte';
  import { gsap } from 'gsap';
  import { ScrollTrigger } from 'gsap/dist/ScrollTrigger.js';
  import BlueprintModel from './BlueprintModel.svelte';
  import exhibits from '$lib/data/blueprint-exhibits.json';

  let main;
  let scrollyContainer;
  let horizontalScroller;
  const sourceFor = (exhibit, id) => exhibit.sources.find(source => source.id === id);

  onMount(() => {
    gsap.registerPlugin(ScrollTrigger);
    const rootElement = main;
    const pinElement = scrollyContainer;
    const trackElement = horizontalScroller;

    // Use the document's native scroll. Smaller windows and reduced-motion
    // preferences get the same exhibits in a regular, readable vertical flow.
    const media = gsap.matchMedia();
    media.add(
      '(min-width: 1000px) and (min-height: 700px) and (pointer: fine) and (prefers-reduced-motion: no-preference)',
      () => {
        const panels = Array.from(rootElement.querySelectorAll('.exhibit-panel'));
        const annotations = Array.from(rootElement.querySelectorAll('.annotation'));
        gsap.set(annotations, { opacity: 0, y: 16 });
        annotations.forEach(annotation => annotation.inert = true);
        let activePanel = -1;
        const updateActivePanel = () => {
          const position = -Number(gsap.getProperty(trackElement, 'xPercent')) / 25;
          const nearest = Math.round(position);
          const index = Math.abs(position - nearest) < 0.001
            ? Math.max(0, Math.min(panels.length - 1, nearest)) : -1;
          if (index === activePanel) return;
          activePanel = index;
          // Citation links in an off-screen sheet must not pull the clipped track
          // sideways when reached with Tab. This doesn't alter the scroll motion.
          panels.forEach((panel, panelIndex) => panel.inert = panelIndex !== index);
        };
        updateActivePanel();

        const timeline = gsap.timeline({
          onUpdate: updateActivePanel,
          scrollTrigger: {
            trigger: pinElement,
            start: 'top top',
            end: () => `+=${pinElement.clientHeight * 6}`,
            pin: true,
            scrub: 0.5,
            anticipatePin: 1,
            invalidateOnRefresh: true
          }
        });

        exhibits.forEach((exhibit, index) => {
          if (index > 0) {
            timeline.to(trackElement, {
              xPercent: -25 * index,
              ease: 'none',
              duration: 1.2
            });
          }
          exhibit.annotations.forEach((_, annotationIndex) => {
            const annotation = rootElement.querySelector(`#exhibit-${exhibit.id}-ann-${annotationIndex}`);
            timeline.to(annotation, {
              opacity: 1,
              y: 0,
              ease: 'power1.inOut',
              duration: 0.7,
              onStart: () => annotation.inert = false,
              onReverseComplete: () => annotation.inert = true
            });
          });
          timeline.to({}, { duration: 0.8 });
        });
        return () => {
          panels.forEach(panel => panel.inert = false);
          annotations.forEach(annotation => annotation.inert = false);
        };
      },
      rootElement
    );

    // Revert only this component's animations and pin spacer on teardown or
    // media-query changes; other sections own their own ScrollTriggers.
    return () => media.revert();
  });
</script>

<div class="blueprint" id="blueprint" bind:this={main}>
  <div class="scrolly-container" bind:this={scrollyContainer}>
    <div class="grid-background" aria-hidden="true"></div>
    <div class="horizontal-scroller" bind:this={horizontalScroller}>
      {#each exhibits as exhibit}
        <section class="exhibit-panel" data-exhibit={exhibit.id} id="exhibit-panel-{exhibit.id}" aria-labelledby="exhibit-title-{exhibit.id}">
          <div class="exhibit-content">
            <header class="sheet-header">
              <div class="exhibit-title-container">
                <span class="exhibit-id">Exhibit {exhibit.id.toUpperCase()}</span>
                <h3 class="exhibit-title" id="exhibit-title-{exhibit.id}">{exhibit.title}</h3>
              </div>
              <p class="exhibit-subtitle">{exhibit.subtitle}</p>
            </header>

            <div class="sheet-body">
              <figure class="drawing">
                <div class="drawing-surface"><BlueprintModel kind={exhibit.id} /></div>
              </figure>
              <ol class="annotations">
                {#each exhibit.annotations as annotation, j}
                  <li class="annotation" id="exhibit-{exhibit.id}-ann-{j}">
                    <div class="note-content">
                      <h4>{annotation.title}</h4>
                      <p>{annotation.text}<span class="citations">
                        {#each annotation.sourceIds as id}
                          {@const source = sourceFor(exhibit, id)}
                          <a href={source.url} target="_blank" rel="noreferrer" aria-label="Source {id}: {source.title}">[{id}]</a>
                        {/each}
                      </span></p>
                    </div>
                  </li>
                {/each}
              </ol>
            </div>

            <footer class="sheet-footer">
              <span class="sources-label">Sources</span>
              <ul class="sources">
                {#each exhibit.sources as source}
                  <li><a href={source.url} target="_blank" rel="noreferrer" title={source.title} aria-label="Source {source.id}: {source.title}, {source.publisher}"><span>[{source.id}]</span> {source.publisher} <span aria-hidden="true">↗</span></a></li>
                {/each}
              </ul>
            </footer>
          </div>
        </section>
      {/each}
    </div>
  </div>
</div>

<style>
  .blueprint {
    --grid-line: rgba(62, 112, 144, 0.075);
    --grid-major: rgba(62, 112, 144, 0.13);
    --blueprint-stroke: #315a75;
    --blueprint-text: #283e4a;
    --blueprint-highlight: #9d4c5e;
    --blueprint-rule: rgba(49, 90, 117, 0.22);
    color: var(--blueprint-text);
    font-family: Arial, sans-serif;
    width: 100%;
    isolation: isolate;
  }
  .scrolly-container { position: relative; width: 100%; }
  .grid-background {
    position: absolute;
    inset: 0;
    background-image:
      linear-gradient(to right, var(--grid-major) 1px, transparent 1px),
      linear-gradient(to bottom, var(--grid-major) 1px, transparent 1px),
      linear-gradient(to right, var(--grid-line) 1px, transparent 1px),
      linear-gradient(to bottom, var(--grid-line) 1px, transparent 1px);
    background-size: 100px 100px, 100px 100px, 20px 20px, 20px 20px;
    pointer-events: none;
  }
  .horizontal-scroller { position: relative; z-index: 1; display: flex; flex-direction: column; gap: 2rem; padding-block: 2rem; }
  .exhibit-panel { display: flex; justify-content: center; align-items: center; width: 100%; }
  .exhibit-content {
    position: relative;
    box-sizing: border-box;
    width: 92%;
    max-width: 1440px;
    padding: clamp(1rem, 2.5vw, 2rem);
    border: 1px solid var(--blueprint-rule);
    background: rgba(255, 255, 255, 0.12);
  }
  .exhibit-content::before, .exhibit-content::after { content: ''; position: absolute; width: 13px; height: 13px; pointer-events: none; }
  .exhibit-content::before { top: -1px; left: -1px; border-top: 2px solid var(--blueprint-stroke); border-left: 2px solid var(--blueprint-stroke); }
  .exhibit-content::after { bottom: -1px; right: -1px; border-bottom: 2px solid var(--blueprint-stroke); border-right: 2px solid var(--blueprint-stroke); }
  .sheet-header { display: flex; align-items: flex-end; justify-content: space-between; gap: 1.5rem; padding-bottom: 1.15rem; border-bottom: 1px solid var(--blueprint-rule); }
  .exhibit-id { display: block; margin-bottom: 0.5rem; font: 0.72rem/1.4 ui-monospace, 'SF Mono', monospace; letter-spacing: 0.1em; color: var(--blueprint-highlight); }
  .exhibit-title { margin: 0; font: 600 clamp(1.5rem, 2.7vw, 2.65rem)/1.1 ui-monospace, 'SF Mono', monospace; letter-spacing: -0.05em; }
  .exhibit-subtitle { margin: 0 0 0.1rem; max-width: 29ch; font-size: 0.86rem; line-height: 1.6; color: #536875; }
  .sheet-body { position: relative; min-height: 610px; margin-block: 1.4rem; }
  .drawing { display: flex; flex-direction: column; align-items: center; position: absolute; inset: 0 27%; min-width: 0; margin: 0; }
  .drawing-surface { flex: 1; width: 100%; min-height: 0; }
  .annotations { padding: 0; margin: 0; list-style: none; }
  .annotation { display: grid; grid-template-columns: minmax(0, 1fr); gap: 0.5rem; position: absolute; box-sizing: border-box; width: 29%; padding: 1rem; border: 1px solid rgba(255, 255, 255, 0.8); border-radius: 9px; background: linear-gradient(135deg, rgba(255, 255, 255, 0.6), rgba(255, 251, 242, 0.32)); box-shadow: 0 3px 15px rgba(49, 90, 117, 0.025); backdrop-filter: blur(7px); }
  .annotation:nth-child(1) { inset: var(--note-1-inset, 3% 1% auto auto); }
  .annotation:nth-child(2) { inset: var(--note-2-inset, 37% auto auto 0); }
  .annotation:nth-child(3) { inset: var(--note-3-inset, auto 0 3% auto); }
  .exhibit-panel[data-exhibit='b'] {
    --note-1-inset: 2% auto auto 1%;
    --note-2-inset: 30% 0 auto auto;
    --note-3-inset: auto auto 3% 0;
  }
  .exhibit-panel[data-exhibit='c'] {
    --note-1-inset: 5% 0 auto auto;
    --note-2-inset: 32% auto auto 0;
    --note-3-inset: auto 1% 4% auto;
  }
  .exhibit-panel[data-exhibit='d'] {
    --note-1-inset: 14% 0 auto auto;
    --note-2-inset: auto auto 14% 1%;
  }
  /* Deliberately placed, stable offsets keep the composition loose without
     moving cards around on reload or letting the rotating model obscure text. */
  @media (min-width: 1200px) and (min-height: 850px) {
    .annotation:nth-child(1) { width: var(--note-1-width, 27%); }
    .annotation:nth-child(2) { width: var(--note-2-width, 28%); }
    .annotation:nth-child(3) { width: var(--note-3-width, 29%); }
    .exhibit-panel[data-exhibit='a'] {
      --note-1-inset: 5% 5% auto auto;
      --note-2-inset: 40% auto auto 1%;
      --note-3-inset: auto 0 4% auto;
    }
    .exhibit-panel[data-exhibit='b'] {
      --note-1-inset: 4% auto auto 3%;
      --note-2-inset: 29% 0 auto auto;
      --note-3-inset: auto auto 5% 0;
      --note-1-width: 28%;
      --note-2-width: 27%;
      --note-3-width: 30%;
    }
    .exhibit-panel[data-exhibit='c'] {
      --note-1-inset: 5% 0 auto auto;
      --note-2-inset: 29% auto auto 2%;
      --note-3-inset: auto 4% 4% auto;
      --note-1-width: 29%;
      --note-2-width: 25%;
      --note-3-width: 27%;
    }
    .exhibit-panel[data-exhibit='d'] {
      --note-1-inset: 12% 4% auto auto;
      --note-2-inset: auto auto 17% 2%;
      --note-1-width: 28%;
      --note-2-width: 29%;
    }
  }
  .note-content { display: contents; }
  h4 { margin: 0; font: 600 0.92rem/1.4 Arial, sans-serif; color: var(--blueprint-stroke); }
  .annotation p { grid-column: 1 / -1; margin: 0; font-size: 0.87rem; line-height: 1.65; }
  .citations { padding-left: 0.15rem; }
  .citations a { display: inline; padding: 0.2rem; color: var(--blueprint-highlight); font-size: 0.7rem; font-weight: 600; text-decoration: none; white-space: nowrap; }
  a:hover { text-decoration: underline; text-underline-offset: 3px; }
  .sheet-footer { display: grid; grid-template-columns: auto minmax(0, 1fr); align-items: baseline; gap: 0.6rem 1.2rem; padding-top: 0.65rem; border-top: 1px solid var(--blueprint-rule); }
  .sources-label { color: #536875; font: 0.65rem/1.5 ui-monospace, 'SF Mono', monospace; }
  .sources { display: flex; flex-wrap: wrap; gap: 0.15rem 1.25rem; margin: 0; padding: 0; list-style: none; }
  .sources a { display: inline-flex; gap: 0.4rem; align-items: baseline; min-height: 28px; padding-block: 0.25rem; color: var(--blueprint-stroke); font-size: 0.67rem; line-height: 1.6; text-decoration: underline; text-decoration-color: rgba(49, 90, 117, 0.35); text-underline-offset: 3px; }
  .sources a > span { font-family: ui-monospace, 'SF Mono', monospace; color: var(--blueprint-highlight); }

  @media (max-width: 999px) {
    .sheet-header { display: block; }
    .exhibit-subtitle { max-width: 45ch; margin-top: 0.9rem; }
    .sheet-body { min-height: 0; margin-block: 1rem 1.5rem; }
    .drawing { position: relative; inset: auto; width: 100%; height: clamp(340px, 65vw, 480px); max-width: 620px; margin: 0 auto 1.5rem; }
    .annotations { display: grid; gap: 1rem; }
    .annotation { position: relative; inset: auto !important; width: 100%; padding: 1rem; }
    .annotation:nth-child(odd) { width: 96%; justify-self: end; }
    .annotation:nth-child(even) { width: 94%; justify-self: start; }
    .annotation p { font-size: 0.94rem; line-height: 1.7; }
    h4 { font-size: 1rem; }
    .sheet-footer { grid-template-columns: minmax(0, 1fr); gap: 0.4rem; }
    .sources { flex-direction: column; gap: 0; }
    .sources a { min-height: 36px; font-size: 0.75rem; }
  }

  @media (min-width: 1000px) and (min-height: 700px) and (pointer: fine) and (prefers-reduced-motion: no-preference) {
    .scrolly-container { height: 100svh; overflow: hidden; }
    .horizontal-scroller { flex-direction: row; gap: 0; padding: 0; height: 100%; width: 400%; will-change: transform; }
    .exhibit-panel { height: 100%; flex: 0 0 25%; width: 25%; }
    .exhibit-content { height: 90%; max-height: 860px; display: grid; grid-template-rows: auto minmax(0, 1fr) auto; }
    .sheet-body { min-height: 0; }
    .annotation { will-change: opacity, transform; }
  }
  @media (min-width: 1000px) and (max-height: 799px) {
    .sheet-header { padding-bottom: 0.8rem; }
    .sheet-body { margin-block: 0.8rem; }
    .annotation { width: 30%; padding: 0.75rem; gap: 0.35rem; }
    .annotation p { font-size: 0.8rem; line-height: 1.55; }
    h4 { font-size: 0.85rem; }
    .sources a { font-size: 0.62rem; }
  }
</style>
