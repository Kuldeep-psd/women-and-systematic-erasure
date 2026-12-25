<script>
  import { onMount, tick } from 'svelte';
  import PioneerCard from './PioneerCard.svelte';
  import PioneerDetails from './PioneerDetails.svelte';
  import Modal from './Modal.svelte';
  import people from '$lib/data/pioneers.json';
  import portraits from '$lib/data/portraits.json';
  import biographies from '$lib/data/biographies.json';

  const pioneers = people.map(person => ({
    ...person,
    name: biographies[person.id]?.name ?? person.name,
    portrait: portraits[person.id],
    biography: biographies[person.id]
  }));
  const categories = [...new Set(pioneers.flatMap(person => person.field.split(', ')))].sort();
  const firstBirthYear = Math.min(...pioneers.map(person => person.year));
  const lastBirthYear = Math.max(...pioneers.map(person => person.year));
  const normalize = value => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  let query = '';
  let selectedCategory = 'all';
  let selectedYear = lastBirthYear;
  let sort = 'name';
  let selectedId = 'ada';
  let wide = false;
  let mobileOpen = false;
  let readingScroll;

  $: terms = normalize(query).trim().split(/\s+/).filter(Boolean);
  $: filteredPioneers = pioneers.filter(person => {
    const categoryMatch = selectedCategory === 'all' || person.field.split(', ').includes(selectedCategory);
    const haystack = normalize([person.name, person.field, person.biography?.location, person.biography?.summary, ...(person.biography?.sections.map(section => section.text) ?? [])].join(' '));
    return categoryMatch && person.year <= selectedYear && terms.every(term => haystack.includes(term));
  }).sort((a, b) => sort === 'year' ? a.year - b.year : a.name.localeCompare(b.name));
  $: current = filteredPioneers.find(person => person.id === selectedId) ?? filteredPioneers[0] ?? null;
  $: currentIndex = current ? filteredPioneers.findIndex(person => person.id === current.id) : -1;
  $: hasFilters = query.length > 0 || selectedCategory !== 'all' || selectedYear !== lastBirthYear;
  $: resetReadingPosition(current?.id);

  onMount(() => {
    const media = window.matchMedia('(min-width: 1000px)');
    const sync = async () => {
      const restoreCardFocus = !media.matches && document.getElementById('gallery-detail')?.contains(document.activeElement);
      wide = media.matches;
      if (wide) mobileOpen = false;
      if (restoreCardFocus) {
        await tick();
        document.querySelector('.gallery .card[aria-pressed="true"]')?.focus({ preventScroll: true });
      }
    };
    sync();
    media.addEventListener('change', sync);
    return () => media.removeEventListener('change', sync);
  });

  async function resetReadingPosition(id) {
    if (!id) return;
    await tick();
    if (readingScroll) readingScroll.scrollTop = 0;
  }

  function showDetails(event) {
    selectedId = event.detail.id;
    if (!wide) mobileOpen = true;
  }

  function stepProfile(direction) {
    const next = filteredPioneers[currentIndex + direction];
    if (next) selectedId = next.id;
  }

  function resetFilters() {
    query = '';
    selectedCategory = 'all';
    selectedYear = lastBirthYear;
  }

</script>

<div class="gallery-container">
  <div class="archive">
    <div class="toolbar">
      <div class="search-control">
        <label for="pioneer-search">Search the collection</label>
        <div class="search-input">
          <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5 5"/></svg>
          <input id="pioneer-search" type="search" bind:value={query} placeholder="Name, field, work…" autocomplete="off" />
        </div>
      </div>
      <div class="filter-control">
        <label for="category-filter">Field of work</label>
        <select id="category-filter" bind:value={selectedCategory}>
          <option value="all">All fields</option>
          {#each categories as category}<option value={category}>{category}</option>{/each}
        </select>
      </div>
      <div class="sort-control">
        <label for="gallery-sort">Sort by</label>
        <select id="gallery-sort" bind:value={sort}>
          <option value="name">{wide ? 'Name A–Z' : 'A–Z'}</option>
          <option value="year">{wide ? 'Birth year' : 'Year'}</option>
        </select>
      </div>
      <div class="year-control">
        <label for="year-filter">Born by <strong>{selectedYear}</strong></label>
        <input id="year-filter" type="range" min={firstBirthYear} max={lastBirthYear} step="1" bind:value={selectedYear} />
      </div>
    </div>
    {#if hasFilters}<div class="filter-actions"><button type="button" class="reset" on:click={resetFilters}>Clear filters <span aria-hidden="true">×</span></button></div>{/if}

    <div class="collection-layout">
      <div class="collection">
        <div class="gallery">
          {#each filteredPioneers as pioneer (pioneer.id)}
            <PioneerCard {pioneer} selected={current?.id === pioneer.id} compact={!wide} on:cardClick={showDetails} />
          {/each}
        </div>
        {#if filteredPioneers.length === 0}
          <div class="empty-state">
            <span class="empty-symbol" aria-hidden="true">∅</span>
            <h3>No matching stories</h3>
            <p>Try another name or field, or widen the birth-year range.</p>
            <button type="button" on:click={resetFilters}>Reset filters</button>
          </div>
        {/if}
      </div>

      {#if wide}
        <aside class="reading-pane" id="gallery-detail" aria-label="Selected biography">
          <div class="reading-toolbar">
            <div>
              <span class="panel-label">In focus</span>
              <span class="profile-count">{current ? `${(currentIndex + 1).toString().padStart(2, '0')} / ${filteredPioneers.length.toString().padStart(2, '0')}` : '—'}</span>
            </div>
            <div class="profile-navigation">
              <button type="button" aria-label="Previous biography" disabled={currentIndex <= 0} on:click={() => stepProfile(-1)}>←</button>
              <button type="button" aria-label="Next biography" disabled={currentIndex < 0 || currentIndex >= filteredPioneers.length - 1} on:click={() => stepProfile(1)}>→</button>
            </div>
          </div>
          <!-- svelte-ignore a11y_no_noninteractive_tabindex (The scrollable reading region needs keyboard access.) -->
          <div class="detail-scroll" bind:this={readingScroll} role="region" aria-label="Biography reading panel" tabindex="0">
            {#if current}
              <PioneerDetails pioneer={current} />
            {:else}
              <div class="panel-empty"><p>A life behind every portrait.</p><span>Clear your filters to return to the collection.</span></div>
            {/if}
          </div>
        </aside>
      {/if}
    </div>
  </div>
  <p class="selection-announcement" role="status" aria-live="polite">{wide && current ? `Showing biography: ${current.name}` : ''}</p>
  {#if mobileOpen && !wide && current}<Modal pioneer={current} on:close={() => mobileOpen = false} />{/if}
</div>

<style>
  .gallery-container {
    --archive-ink: #333;
    --archive-muted: #66565f;
    --archive-accent: #974557;
    --archive-line: rgba(151, 69, 87, 0.16);
    --archive-glass-border: rgba(255, 255, 255, 0.7);
    --archive-glass: rgba(255, 255, 255, 0.38);
    width: 100%;
    max-width: 1360px;
    min-width: 0;
    margin: 0 auto;
    color: var(--archive-ink);
    font-family: Arial, sans-serif;
    text-align: left;
  }
  .toolbar { display: grid; grid-template-columns: minmax(0, 1fr) 210px 140px 160px; align-items: start; gap: 1rem; padding: 1.5rem 1.75rem; border-bottom: 1px solid var(--archive-line); }
  label { display: block; font: 500 0.85rem/1.5 Arial, sans-serif; color: var(--archive-accent); margin-bottom: 0.4rem; }
  input, select { min-width: 0; max-width: 100%; min-height: 44px; border: 1px solid var(--archive-glass-border); border-radius: 10px; color: var(--archive-ink); background: var(--archive-glass); font-size: 0.85rem; box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.55); }
  input:hover, select:hover { border-color: rgba(151, 69, 87, 0.35); }
  select option { background: #fff5f5; color: #333; }
  select { width: 100%; padding: 0.65rem 1.8rem 0.65rem 0.75rem; }
  .search-input { position: relative; }
  .search-input input { width: 100%; padding: 0.65rem 0.75rem 0.65rem 2.45rem; }
  .search-input input::placeholder { color: var(--archive-muted); }
  .search-input svg { position: absolute; top: 13px; left: 13px; width: 18px; height: 18px; stroke: var(--archive-muted); stroke-width: 1.6; fill: none; pointer-events: none; }
  .filter-actions { display: flex; justify-content: flex-end; padding: 0 1.75rem; border-bottom: 1px solid var(--archive-line); }
  .year-control { min-width: 0; }
  .year-control label { white-space: nowrap; }
  .year-control label strong { color: var(--archive-ink); font-weight: 500; font-variant-numeric: tabular-nums; }
  input[type='range'] { width: 100%; margin: 0; accent-color: var(--archive-accent); background: transparent; box-shadow: none; }
  .reset { border: 0; background: none; color: var(--archive-accent); min-height: 44px; padding: 0 0.25rem; font-size: 0.75rem; cursor: pointer; }
  .reset span { margin-left: 0.5rem; font-size: 1.2rem; }
  .collection-layout { display: grid; grid-template-columns: minmax(0, 1.45fr) minmax(360px, 1fr); align-items: start; gap: 0; }
  .collection { min-width: 0; padding: 1.2rem 1.3rem 2rem; }
  .gallery { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 1rem 0.55rem; align-items: stretch; }
  .reading-pane { min-width: 0; position: sticky; top: 1.5rem; margin: 1.5rem 1.5rem 1.5rem 0; border: 1px solid var(--archive-glass-border); border-radius: 20px; background: rgba(255, 255, 255, 0.45); backdrop-filter: blur(20px); -webkit-backdrop-filter: blur(20px); box-shadow: 0 8px 24px rgba(91, 64, 115, 0.07), inset 0 1px 0 rgba(255, 255, 255, 0.6); max-height: calc(100dvh - 3rem); display: flex; flex-direction: column; }
  .reading-toolbar { display: flex; align-items: center; justify-content: space-between; min-height: 60px; padding: 0.4rem 0.6rem 0.4rem 1.5rem; border-bottom: 1px solid var(--archive-line); gap: 1rem; flex-shrink: 0; }
  .panel-label { font: 1.15rem/1.4 'lores-22-serif', Georgia, serif; color: var(--archive-accent); }
  .profile-count { margin-left: 0.7rem; font: 0.65rem/1.5 ui-monospace, monospace; color: var(--archive-muted); }
  .profile-navigation { display: flex; gap: 0.35rem; }
  .profile-navigation button { border: 1px solid rgba(255, 255, 255, 0.55); border-radius: 50%; width: 44px; height: 44px; font: 1.3rem ui-monospace, monospace; background: rgba(255, 255, 255, 0.3); color: var(--archive-ink); cursor: pointer; }
  .profile-navigation button:hover:not(:disabled) { background: rgba(255, 255, 255, 0.8); }
  .profile-navigation button:disabled { opacity: 0.3; cursor: default; }
  .detail-scroll { min-height: 0; overflow-y: auto; scrollbar-width: thin; scrollbar-color: rgba(151, 69, 87, 0.35) transparent; scrollbar-gutter: stable; border-radius: 0 0 20px 20px; }
  .detail-scroll:focus-visible { outline-offset: -4px; }
  .panel-empty { padding: 3rem 2rem; line-height: 1.7; }
  .panel-empty p { font: 1.4rem/1.4 'bookmania', Georgia, serif; }
  .panel-empty span { color: var(--archive-muted); font-size: 0.85rem; }
  .empty-state { text-align: center; padding: 3rem 1rem 5rem; }
  .empty-symbol { color: var(--archive-accent); font: 2.5rem 'bookmania', Georgia, serif; }
  .empty-state h3 { font: 1.5rem 'bookmania', Georgia, serif; }
  .empty-state p { color: var(--archive-muted); font-size: 0.9rem; line-height: 1.7; }
  .empty-state button { margin-top: 0.5rem; color: var(--archive-accent); background: rgba(255, 255, 255, 0.5); border: 1px solid var(--archive-accent); border-radius: 10px; min-height: 44px; padding: 0.6rem 1rem; cursor: pointer; }
  .selection-announcement { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
  @media (max-width: 1199px) { .gallery { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
  @media (max-width: 999px) {
    input, select { font-size: 1rem; }
    .collection-layout { grid-template-columns: minmax(0, 1fr); }
    .gallery { grid-template-columns: repeat(4, minmax(0, 1fr)); }
    .toolbar { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  }
  @media (max-width: 700px) {
    .toolbar { grid-template-columns: minmax(0, 1fr) minmax(0, 0.8fr); gap: 0.8rem; padding: 1rem 1rem 0.5rem; }
    .search-control { grid-column: 1 / -1; }
    .filter-actions { padding: 0 1rem; }
    .year-control { grid-column: 1 / -1; display: grid; grid-template-columns: auto minmax(0, 1fr); gap: 1rem; align-items: center; }
    .year-control label { margin: 0; }
    .collection { padding: 1rem 0.7rem 1.5rem; }
    .gallery { grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 0.8rem 0.2rem; }
  }
  @media (max-width: 480px) {
    .gallery { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  }
  @media (max-height: 500px) and (min-width: 1000px) {
    .reading-pane { top: 0.5rem; max-height: calc(100dvh - 1rem); }
  }
</style>
