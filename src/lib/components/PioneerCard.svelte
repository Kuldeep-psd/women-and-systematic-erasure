<script>
  import { createEventDispatcher } from 'svelte';
  import PixelPortrait from './PixelPortrait.svelte';

  export let pioneer;
  export let selected = false;
  export let compact = false;
  const dispatch = createEventDispatcher();
</script>

<button
  type="button"
  class="card"
  class:selected
  aria-label="Read about {pioneer.name}, {pioneer.field}"
  aria-pressed={selected}
  aria-controls={compact ? undefined : 'gallery-detail'}
  aria-haspopup={compact ? 'dialog' : undefined}
  on:click={() => dispatch('cardClick', pioneer)}
>
  <span class="portrait-frame">
    <PixelPortrait portrait={pioneer.portrait} name={pioneer.name} decorative />
  </span>
  <span class="caption" aria-hidden="true">
    <span class="name">{pioneer.name}</span>
    <span class="field">{pioneer.field}</span>
  </span>
</button>

<style>
  .card {
    display: flex;
    flex-direction: column;
    align-items: stretch;
    width: 100%;
    min-width: 0;
    padding: 6px;
    border: 1px solid transparent;
    border-radius: 12px;
    background: transparent;
    color: var(--archive-ink);
    font: inherit;
    text-align: left;
    cursor: pointer;
    scroll-margin-block: 2rem;
    transition: background 180ms ease, border-color 180ms ease, box-shadow 180ms ease;
  }
  .portrait-frame { position: relative; display: block; width: 100%; }
  .caption { display: flex; flex-direction: column; gap: 0.35rem; padding: 0.75rem 0.2rem 0.45rem; }
  .name { font-family: 'lores-22-serif', Georgia, serif; font-weight: 400; font-size: 1.35rem; line-height: 1.15; }
  .field { color: var(--archive-muted); font-size: 0.73rem; line-height: 1.5; }
  .selected {
    border-color: rgba(255, 255, 255, 0.85);
    background: linear-gradient(140deg, rgba(255, 255, 255, 0.5), rgba(255, 255, 255, 0.18));
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    box-shadow: 0 8px 24px rgba(151, 69, 87, 0.08), inset 0 1px 0 rgba(255, 255, 255, 0.7);
  }
  @media (hover: hover) {
    .card:hover { background: rgba(255, 255, 255, 0.35); border-color: var(--archive-glass-border); }
    .card.selected:hover { border-color: rgba(255, 255, 255, 0.95); background: linear-gradient(140deg, rgba(255, 255, 255, 0.6), rgba(255, 255, 255, 0.25)); }
  }
  @media (max-width: 400px) {
    .card { padding: 4px; }
    .name { font-size: 1.2rem; }
  }
</style>
