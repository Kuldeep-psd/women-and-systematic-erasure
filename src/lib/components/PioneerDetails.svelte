<script>
  import PixelPortrait from './PixelPortrait.svelte';

  export let pioneer;
  export let titleId = 'pioneer-detail-title';
  $: biography = pioneer.biography;
  const sourceFor = (sources, id) => sources?.find(source => source.id === id);
</script>

<article class="biography" aria-labelledby={titleId}>
  <header class="profile-header">
    <div class="profile-portrait">
      {#key pioneer.id}<PixelPortrait portrait={pioneer.portrait} name={pioneer.name} eager />{/key}
    </div>
    <div class="identity">
      <p class="lifespan">{biography?.lifespan ?? `Born ${pioneer.year}`}</p>
      <h3 id={titleId} tabindex="-1">{pioneer.name}</h3>
      <p class="field">{pioneer.field}</p>
      {#if biography?.location}<p class="location">{biography.location}</p>{/if}
    </div>
  </header>

  {#if biography}
    <p class="summary">{biography.summary}</p>
    {#each biography.sections as section}
      <section class="story-section">
        <h4>{section.title}</h4>
        <p>{section.text}<span class="citations">
          {#each section.sourceIds as id}
            {@const source = sourceFor(biography.sources, id)}
            {#if source}<a href={source.url} target="_blank" rel="noreferrer" aria-label="Source {id}: {source.title}">[{id}]</a>{/if}
          {/each}
        </span></p>
      </section>
    {/each}

    <section class="story-section milestones">
      <h4>A life in moments</h4>
      <ol>
        {#each biography.milestones as milestone}
          <li>
            <span class="year">{milestone.year}</span>
            <p>{milestone.text}<span class="citations">
              {#each milestone.sourceIds as id}
                {@const source = sourceFor(biography.sources, id)}
                {#if source}<a href={source.url} target="_blank" rel="noreferrer" aria-label="Source {id}: {source.title}">[{id}]</a>{/if}
              {/each}
            </span></p>
          </li>
        {/each}
      </ol>
    </section>

    <section class="sources story-section">
      <h4>Sources & further reading</h4>
      <ol>
        {#each biography.sources as source}
          <li>
            <span class="source-number">{source.id.toString().padStart(2, '0')}</span>
            <a href={source.url} target="_blank" rel="noreferrer">
              <span class="source-publisher">{source.publisher}</span>
              <span>{source.title} <span aria-hidden="true">↗</span></span>
            </a>
          </li>
        {/each}
      </ol>
    </section>
  {/if}
</article>

<style>
  .biography { padding: 1.5rem; text-align: left; overflow-wrap: break-word; }
  .profile-header { display: grid; grid-template-columns: 100px minmax(0, 1fr); align-items: center; gap: 1.1rem; }
  .profile-portrait { width: 100%; padding: 4px; border: 1px solid var(--archive-glass-border); background: rgba(255, 255, 255, 0.22); }
  .lifespan { margin: 0 0 0.5rem; font: 0.75rem/1.4 ui-monospace, monospace; letter-spacing: 0.04em; color: var(--archive-muted); }
  h3 { margin: 0 0 0.65rem; font: 400 clamp(1.9rem, 2.6vw, 2.5rem)/1.02 'lores-22-serif', Georgia, serif; color: var(--archive-accent); }
  .field { font-size: 0.76rem; line-height: 1.5; color: var(--archive-accent); font-weight: 600; margin: 0; }
  .location { margin: 0.4rem 0 0; font-size: 0.75rem; line-height: 1.5; color: var(--archive-muted); }
  .summary { font: 400 1.16rem/1.55 'bookmania', Georgia, serif; letter-spacing: -0.02em; margin: 1.8rem 0; padding-bottom: 1.6rem; border-bottom: 1px solid var(--archive-line); }
  .story-section { margin-top: 1.8rem; }
  h4 { margin: 0 0 0.7rem; color: var(--archive-accent); font: 600 1rem/1.4 Arial, sans-serif; }
  .story-section > p { margin: 0; font-size: 0.9rem; line-height: 1.8; }
  .citations { display: inline; padding-left: 0.15rem; white-space: normal; }
  .citations a { color: var(--archive-accent); font-size: 0.72rem; font-weight: 600; padding: 0.2rem; text-decoration: none; white-space: nowrap; }
  a:hover { text-decoration: underline; text-underline-offset: 0.2em; }
  ol { list-style: none; margin: 0; padding: 0; }
  .milestones ol { border-left: 1px solid var(--archive-line); margin-left: 4px; padding-left: 1rem; }
  .milestones li { position: relative; padding: 0 0 1.1rem; }
  .milestones li::before { content: ''; width: 7px; height: 7px; background: var(--archive-accent); position: absolute; left: calc(-1rem - 4px); top: 5px; }
  .milestones li:last-child { padding-bottom: 0; }
  .year { font: 600 0.76rem/1.4 ui-monospace, monospace; }
  .milestones p { margin: 0.3rem 0 0; font-size: 0.83rem; line-height: 1.65; }
  .sources { border-top: 1px solid var(--archive-line); padding-top: 1.5rem; }
  .sources li { display: grid; grid-template-columns: 1.3rem minmax(0, 1fr); gap: 0.5rem; margin-bottom: 0.65rem; }
  .source-number { font: 0.7rem/1.7 ui-monospace, monospace; padding-top: 0.5rem; color: var(--archive-muted); }
  .sources a { color: var(--archive-ink); font-size: 0.8rem; line-height: 1.6; padding: 0.3rem 0; text-decoration: none; min-height: 44px; }
  .source-publisher { display: block; font-size: 0.68rem; color: var(--archive-muted); margin-bottom: 0.1rem; }
  .sources a:hover { text-decoration: underline; }
  @media (max-width: 400px) {
    .biography { padding: 1.25rem; }
    .profile-header { grid-template-columns: 84px minmax(0, 1fr); gap: 1rem; }
    h3 { font-size: 1.9rem; }
  }
</style>
