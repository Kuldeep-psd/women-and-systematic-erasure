<script>
    import { onMount } from 'svelte';
    import { fade } from 'svelte/transition';
    import rightsData from '$lib/data/rights-milestones.json';

    let currentIndex = 0;
    let selectedCountry = null;
    let notesOpen = false;
    let notesSummary;
    let reducedMotion = true;

    onMount(() => {
        const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
        const updatePreference = () => { reducedMotion = preference.matches; };
        updatePreference();
        preference.addEventListener('change', updatePreference);
        return () => preference.removeEventListener('change', updatePreference);
    });

    $: currentRight = rightsData[currentIndex];
    $: hasComparison = currentRight.rows.some(row => row.m != null);
    $: visibleNotes = selectedCountry ? currentRight.rows.filter(row => row.country === selectedCountry) : currentRight.rows;

    // Timeline Configuration
    const minYear = 1800;
    const maxYear = 2025;
    const totalYears = maxYear - minYear;
    
    const timelineMarkers = [
        { name: '1800', year: 1800 },
        { name: '1850', year: 1850 },
        { name: '1900', year: 1900 },
        { name: '1950', year: 1950 },
        { name: '2000', year: 2000 }
    ];

    const countryFlags = { 'United Kingdom': '🇬🇧', 'France': '🇫🇷', 'USA': '🇺🇸', 'Germany': '🇩🇪', 'Switzerland': '🇨🇭' };

    function yearToPosition(year) {
        if (!year || year < minYear) return 0;
        if (year > maxYear) return 100;
        return ((year - minYear) / totalYears) * 100;
    }
    
    function getGapWidth(m, w) {
        if (!m || !w) return 0;
        return Math.abs(yearToPosition(w) - yearToPosition(m));
    }

    function nextRight() {
        selectedCountry = null;
        notesOpen = false;
        currentIndex = (currentIndex + 1) % rightsData.length;
    }

    function prevRight() {
        selectedCountry = null;
        notesOpen = false;
        currentIndex = (currentIndex - 1 + rightsData.length) % rightsData.length;
    }

    function selectCountry(country) {
        const close = selectedCountry === country && notesOpen;
        selectedCountry = close ? null : country;
        notesOpen = !close;
    }

    function rowDescription(row) {
        const date = row.wLabel ?? row.w ?? 'See the country note';
        return `${row.country}. ${hasComparison ? `Men’s benchmark: ${row.m ?? 'not plotted'}. Women’s milestone: ` : 'Milestone: '}${date}. Read context and sources.`;
    }

    function showAllNotes() {
        selectedCountry = null;
        notesSummary?.focus();
    }
</script>

<section id="rights" class="rights-timeline" aria-labelledby="rights-title">
    <div class="glass-container">
        
        <header class="chart-header">
            <div class="header-left" aria-live="polite" aria-atomic="true">
                <span class="step-indicator">{(currentIndex + 1).toString().padStart(2, '0')} / {rightsData.length.toString().padStart(2, '0')}</span>
                
                {#key currentRight.title}
                    <div class="text-wrapper" in:fade={{ duration: reducedMotion ? 0 : 180 }}>
                        <h2 id="rights-title">{currentRight.title}</h2>
                    </div>
                {/key}
            </div>
            
            <div class="header-right">

                
                <div class="nav-controls">
                    <button type="button" on:click={prevRight} aria-label="Previous right">
                        <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
                    </button>
                    <button type="button" on:click={nextRight} aria-label="Next right">
                        <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                    </button>
                </div>
                <div class="legend">
                    {#if hasComparison}<div class="legend-item"><span class="dot-sample men"></span> Men</div>{/if}
                    <div class="legend-item"><span class="dot-sample women"></span> {hasComparison ? 'Women' : 'Milestone'}</div>
                </div>
            </div>
        </header>

        <div class="chart-body">
            <div class="grid-lines" aria-hidden="true">
                {#each timelineMarkers as marker}
                    <div class="grid-line" style="left: {yearToPosition(marker.year)}%;">
                        <span class="grid-year" class:minor-year={marker.year === 1850 || marker.year === 1950}>{marker.name}</span>
                    </div>
                {/each}
            </div>

            <div class="rows-container">
                {#each currentRight.rows as d}
                    {@const country = d.country}
                    <button
                        type="button"
                        class="country-row"
                        class:details-visible={selectedCountry === country && notesOpen}
                        aria-pressed={selectedCountry === country && notesOpen}
                        aria-controls="rights-notes-content"
                        aria-label={rowDescription(d)}
                        on:click={() => selectCountry(country)}
                    >
                        <span class="country-meta" aria-hidden="true">
                            <span class="flag">{countryFlags[country]}</span>
                            <span class="name">{country}</span>
                        </span>

                        <span class="track" class:single-milestone={!d.m} aria-hidden="true">
                            {#if d.m && d.w}
                                <span class="gap-line"
                                    style="left: {Math.min(yearToPosition(d.m), yearToPosition(d.w))}%; width: {getGapWidth(d.m, d.w)}%;">
                                </span>
                            {/if}
                            {#if d.m}
                                <span class="data-point-wrapper men-wrapper" style="left: {yearToPosition(d.m)}%;">
                                    <span class="data-point men-point"></span>
                                    <span class="year-label below">{d.m}</span>
                                </span>
                            {/if}
                            {#if d.w}
                                <span class="data-point-wrapper women-wrapper" style="left: {yearToPosition(d.w)}%;">
                                    <span class="data-point women-point"></span>
                                    <span class="year-label above">{d.wLabel ?? d.w}</span>
                                </span>
                            {:else}
                                <span class="no-data">{d.wLabel ?? 'See note'}</span>
                            {/if}
                        </span>
                    </button>
                {/each}
            </div>
        </div>

        <footer class="chart-footer">
            <p class="chart-hint">Select a country for context.</p>
            <details class="notes" bind:open={notesOpen}>
                <summary bind:this={notesSummary}>Notes &amp; sources <svg aria-hidden="true" width="14" height="14" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><path d="m5 7.5 5 5 5-5" /></svg></summary>
                <div id="rights-notes-content" class="notes-content">
                    <div class="country-notes" aria-live="polite" aria-atomic="true">
                        {#each visibleNotes as row}
                            <section class="country-note" aria-label={row.country}>
                                <h3>{row.country} <span>{row.wLabel ?? row.w ?? ''}</span></h3>
                                <p>{row.note}</p>
                                <ul class="source-links" aria-label="Sources for {row.country}">
                                    {#each row.sources as citation}
                                        <li><a href={citation.url} target="_blank" rel="noreferrer" title={citation.title}>{citation.publisher}<span aria-hidden="true"> ↗</span></a></li>
                                    {/each}
                                </ul>
                            </section>
                        {/each}
                    </div>
                    {#if selectedCountry}<button type="button" class="all-notes" on:click={showAllNotes}>Read all five country notes</button>{/if}
                </div>
            </details>
        </footer>
    </div>
</section>

<style>
    /* Typography & Variables */
    .rights-timeline {
        --glass-bg: rgba(255, 255, 255, 0.25);
        --glass-border: rgba(255, 255, 255, 0.4);
        --glass-shadow: 0 8px 32px 0 rgba(31, 38, 135, 0.1);
        --primary: #333;
        --accent: #e56d7c;
        --accent-text: #9b3443;
        --country-width: 140px;
        --men-color: #6c757d;
        --font-serif: "Bookmania", "Georgia", serif;
        --font-sans: "Inter", -apple-system, BlinkMacSystemFont, sans-serif;
    }

    /* Layout Containers */
    .rights-timeline {
        position: relative;
        width: 100%;
        padding-block: 2rem;
        display: flex;
        align-items: center;
        justify-content: center;
        min-width: 0;
    }

    .glass-container {
        box-sizing: border-box;
        width: min(92%, 1200px);
        min-width: 0;
        background: var(--glass-bg);
        backdrop-filter: blur(16px);
        -webkit-backdrop-filter: blur(16px);
        border: 1px solid var(--glass-border);
        border-radius: 24px;
        padding: clamp(1.25rem, 4vw, 3rem);
        box-shadow: var(--glass-shadow);
        display: flex;
        flex-direction: column;
        gap: 2rem;
    }

    /* --- HEADER STYLING (FIXED LAYOUT) --- */
    .chart-header {
        display: flex;
        justify-content: space-between;
        align-items: flex-end;
        padding-bottom: 1.5rem;
        border-bottom: 1px solid var(--glass-border);
        min-height: 120px;
        gap: 1.5rem;
    }

    .header-left {
        display: flex;
        flex-direction: column;
        gap: 0.5rem;
        flex: 1;
        min-width: 0;
        position: relative;
    }

    .header-right {
        display: flex;
        flex-direction: column;
        align-items: flex-end;
        gap: 1rem;
        flex-shrink: 0; /* Prevents right side from shrinking */
        width: 150px;
    }

    .step-indicator {
        font-family: var(--font-sans);
        font-size: 0.85rem;
        letter-spacing: 0.1em;
        text-transform: uppercase;
        color: #666;
    }

    /* Text wrapper handles the Slide transition without jumping */
    .text-wrapper {
        display: block;
        min-height: 3rem;
    }

    .header-left h2 {
        font-family: var(--font-serif);
        font-size: clamp(1.6rem, 3vw, 2.5rem);
        font-weight: 700;
        margin: 0;
        line-height: 1.15;
        color: var(--primary);
        overflow-wrap: break-word;
    }

    /* Legend - Fixed Position */
    .legend {
        display: flex;
        gap: 15px;
        font-size: 0.8rem;
        font-family: var(--font-sans);
        color: #555;
        background: rgba(255,255,255,0.4);
        padding: 6px 14px;
        border-radius: 20px;
    }
    .legend-item { display: flex; align-items: center; gap: 6px; }
    .dot-sample { width: 10px; height: 10px; border-radius: 50%; display: block; }
    .dot-sample.men { background: var(--men-color); border-radius: 2px; }
    .dot-sample.women { background: var(--accent); }

    .nav-controls {
        display: flex;
        gap: 1rem;
    }

    .nav-controls button {
        background: rgba(255,255,255,0.4);
        border: 1px solid var(--glass-border);
        width: 48px;
        height: 48px;
        border-radius: 50%;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        color: var(--primary);
        transition: background-color 0.2s ease, transform 0.2s ease, box-shadow 0.2s ease;
    }

    .nav-controls button:hover {
        background: white;
        transform: scale(1.05);
        box-shadow: 0 4px 12px rgba(0,0,0,0.05);
    }

    button:focus-visible {
        outline: 2px solid var(--accent-text);
        outline-offset: 4px;
    }

    /* The axis and row tracks share exactly the same country-label gutter. */
    .chart-body {
        position: relative;
        padding-top: 1.5rem;
        padding-right: 1.25rem;
    }
    .grid-lines { position: absolute; top: 1.5rem; bottom: 0; left: var(--country-width); right: 1.25rem; pointer-events: none; }
    .grid-line { position: absolute; height: 100%; border-left: 1px dashed rgba(0,0,0,0.1); }
    .grid-year { position: absolute; top: -25px; transform: translateX(-50%); font-size: 0.8rem; color: #666; font-family: var(--font-sans); }

    .rows-container { display: flex; flex-direction: column; gap: 0.75rem; }
    .country-row {
        position: relative;
        display: flex;
        align-items: center;
        width: 100%;
        min-height: 56px;
        border: 0;
        border-radius: 4px;
        padding: 0;
        background: transparent;
        text-align: left;
        cursor: pointer;
        font: inherit;
        -webkit-tap-highlight-color: transparent;
    }
    .details-visible { background: rgba(255, 255, 255, 0.3); }
    .country-meta { width: var(--country-width); display: flex; align-items: center; gap: 12px; flex-shrink: 0; padding-right: 1rem; box-sizing: border-box; }
    .flag { font-size: 1.5rem; }
    .name { font-family: var(--font-sans); font-weight: 600; font-size: 0.95rem; color: var(--primary); }
    .track { flex: 1; min-width: 0; height: 32px; position: relative; display: flex; align-items: center; }
    .single-milestone::before { content: ''; position: absolute; inset-inline: 0; top: 50%; border-top: 1px solid rgba(108, 117, 125, 0.18); }

    .gap-line {
        position: absolute; height: 2px; top: 50%; transform: translateY(-50%);
        background: linear-gradient(to right, var(--men-color), var(--accent));
        opacity: 0.4; transition: left 0.35s ease, width 0.35s ease;
    }

    .data-point-wrapper {
        position: absolute; transform: translateX(-50%);
        display: flex; flex-direction: column; align-items: center;
        transition: left 0.35s ease;
        z-index: 1;
    }

    .data-point { width: 16px; height: 16px; border-radius: 50%; }
    .men-point { background: var(--men-color); width: 12px; height: 12px; opacity: 0.8; border-radius: 2px; }
    .women-point { background: var(--accent); border: 3px solid rgba(255,255,255,0.8); box-shadow: 0 2px 8px rgba(229, 109, 124, 0.4); }

    .year-label {
        position: absolute; font-size: 0.8rem; font-weight: 600; opacity: 1;
        transition: opacity 0.15s ease; font-family: var(--font-sans);
        padding: 2px 4px; pointer-events: none; white-space: nowrap;
    }
    .year-label.above { bottom: calc(100% + 3px); color: var(--accent-text); }
    .year-label.below { top: calc(100% + 3px); color: #555; }
    .country-row:hover .year-label,
    .country-row:focus-visible .year-label,
    .details-visible .year-label { opacity: 1; }
    .no-data { margin-left: auto; font-size: 0.8rem; color: #666; font-style: italic; }

    .chart-footer { position: relative; border-top: 1px solid var(--glass-border); padding-top: 0.65rem; }
    .chart-hint { position: absolute; left: 0; top: 0.65rem; margin: 0; padding-block: 0.65rem; font: 0.78rem/1.5 var(--font-sans); color: #61515c; pointer-events: none; }
    .notes { font-family: var(--font-sans); font-size: 0.85rem; color: #51454e; }
    .notes summary { margin-left: auto; min-height: 44px; width: fit-content; display: flex; align-items: center; gap: 0.5rem; cursor: pointer; color: var(--accent-text); list-style: none; }
    .notes summary::-webkit-details-marker { display: none; }
    .notes[open] summary svg { transform: rotate(180deg); }
    .notes summary:focus-visible, .source-links a:focus-visible { outline: 2px solid var(--accent-text); outline-offset: 4px; border-radius: 2px; }
    .notes-content { padding-top: 0.9rem; }
    .country-notes { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1.35rem 2.5rem; }
    .country-note:only-child { grid-column: 1 / -1; max-width: 75ch; }
    .country-note h3 { margin: 0 0 0.45rem; font: 600 0.9rem/1.5 var(--font-sans); color: var(--primary); }
    .country-note h3 span { margin-left: 0.5rem; color: var(--accent-text); font-variant-numeric: tabular-nums; }
    .country-note p { margin: 0; font: 0.85rem/1.65 var(--font-sans); }
    .source-links { display: flex; flex-wrap: wrap; gap: 0.2rem 1rem; margin: 0.45rem 0 0; padding: 0; list-style: none; }
    .source-links a { color: var(--accent-text); text-underline-offset: 3px; font-size: 0.76rem; display: inline-block; padding-block: 0.3rem; }
    .all-notes { margin: 1.1rem 0 0; padding: 0.5rem 0; border: 0; background: transparent; color: var(--accent-text); font: 0.78rem/1.5 var(--font-sans); cursor: pointer; text-decoration: underline; text-underline-offset: 3px; }

    @media (max-width: 768px) {
        .rights-timeline { --country-width: 90px; }
        .glass-container { width: 95%; gap: 2.25rem; }
        .header-left h2 { font-size: 1.65rem; }
        .header-right { width: 100%; flex-direction: row; align-items: center; justify-content: space-between; gap: 0.75rem; }
        .chart-header { flex-direction: column; align-items: stretch; gap: 1rem; min-height: 0; }
        .text-wrapper { min-height: 0; }
        .country-meta { align-items: flex-start; flex-direction: column; gap: 2px; padding-right: 0.75rem; }
        .flag { font-size: 1.15rem; }
        .name { font-size: 0.75rem; line-height: 1.25; }
        .legend { gap: 10px; padding: 6px 10px; font-size: 0.75rem; }
        .nav-controls { gap: 0.5rem; }
        .country-row { min-height: 68px; }
        .rows-container { gap: 0.5rem; }
        .grid-year { font-size: 0.65rem; }
        .year-label { font-size: 0.72rem; opacity: 1; }
        .no-data { font-size: 0.7rem; max-width: 6rem; text-align: right; }
        .country-notes { grid-template-columns: minmax(0, 1fr); }
        .chart-hint { position: static; padding: 0.2rem 0; font-size: 0.75rem; }
        .notes summary { margin-left: 0; }
    }

    @media (max-width: 380px) {
        .glass-container { width: 100%; }
        .header-right { flex-direction: column; align-items: flex-start; }
        .grid-year.minor-year { display: none; }
    }

    @media (pointer: coarse) {
        .year-label { opacity: 1; }
        .country-row { min-height: 68px; }
    }

    @media (prefers-reduced-motion: reduce) {
        .nav-controls button, .gap-line, .data-point-wrapper, .year-label { transition: none; }
        .nav-controls button:hover { transform: none; }
    }
</style>
