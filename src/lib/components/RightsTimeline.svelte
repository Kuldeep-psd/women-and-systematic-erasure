<script>
    import { fly } from 'svelte/transition';

    // Updated Data: 'w' = Women, 'm' = Men
    // m: 1600 represents "Always / Since start of history"
    const rightsData = [
        {
            title: 'Legal Personhood',
            subtitle: 'End of Coverture',
            data: { 'United Kingdom': { w: 1973, m: 1600 }, 'France': { w: 1970, m: 1804 }, 'USA': { w: 1970, m: 1600 }, 'Germany': { w: 1977, m: 1900 }, 'Switzerland': { w: 1988, m: 1907 } }
        },
        {
            title: 'Full Voting Rights',
            subtitle: 'Universal Suffrage',
            data: { 'United Kingdom': { w: 1928, m: 1918 }, 'France': { w: 1944, m: 1848 }, 'USA': { w: 1920, m: 1870 }, 'Germany': { w: 1918, m: 1871 }, 'Switzerland': { w: 1971, m: 1848 } }
        },
        {
            title: 'Financial Independence',
            subtitle: 'Right to Open Bank Accounts',
            data: { 'United Kingdom': { w: 1975, m: 1600 }, 'France': { w: 1965, m: 1600 }, 'USA': { w: 1974, m: 1600 }, 'Germany': { w: 1962, m: 1600 }, 'Switzerland': { w: 1988, m: 1600 } }
        },
        {
            title: 'Marital Rape Laws',
            subtitle: 'Criminalization',
            data: { 'United Kingdom': { w: 1991, m: 1600 }, 'France': { w: 1990, m: 1600 }, 'USA': { w: 1993, m: 1600 }, 'Germany': { w: 1997, m: 1600 }, 'Switzerland': { w: 1992, m: 1600 } }
        },
        {
            title: 'Equal Pay Legislation',
            subtitle: 'Workplace Equality',
            data: { 'United Kingdom': { w: 1970, m: 1600 }, 'France': { w: 1972, m: 1600 }, 'USA': { w: 1963, m: 1600 }, 'Germany': { w: 1980, m: 1600 }, 'Switzerland': { w: 1981, m: 1600 } }
        },
        {
            title: 'First Women Head of State',
            subtitle: 'Political Leadership',
            data: { 'United Kingdom': { w: 1979, m: 1721 }, 'France': { w: 1991, m: 1848 }, 'USA': { w: null, m: 1789 }, 'Germany': { w: 2005, m: 1871 }, 'Switzerland': { w: 1999, m: 1848 } }
        },
        {
            title: 'University Access',
            subtitle: 'Higher Education',
            data: { 'United Kingdom': { w: 1878, m: 1600 }, 'France': { w: 1861, m: 1600 }, 'USA': { w: 1870, m: 1636 }, 'Germany': { w: 1900, m: 1600 }, 'Switzerland': { w: 1867, m: 1600 } }
        }
    ];

    let currentIndex = 0;

    $: currentRight = rightsData[currentIndex];
    $: countries = Object.keys(rightsData[0].data);

    // Timeline Configuration
    const minYear = 1600;
    const maxYear = 2010;
    const totalYears = maxYear - minYear;
    
    const timelineMarkers = [
        { name: '1600', year: 1600 },
        { name: '1700', year: 1700 },
        { name: '1800', year: 1800 },
        { name: '1900', year: 1900 },
        { name: '2000', year: 2000 }
    ];

    const countryFlags = { 'United Kingdom': '🇬🇧', 'France': '🇫🇷', 'USA': '🇺🇸', 'Germany': '🇩🇪', 'Switzerland': '🇨🇭' };

    function yearToPosition(year) {
        if (!year || year < minYear) return -5;
        if (year > maxYear) return 100;
        return ((year - minYear) / totalYears) * 100;
    }
    
    function getGapWidth(m, w) {
        if (!m || !w) return 0;
        return Math.abs(yearToPosition(w) - yearToPosition(m));
    }

    function nextRight() {
        currentIndex = (currentIndex + 1) % rightsData.length;
    }

    function prevRight() {
        currentIndex = (currentIndex - 1 + rightsData.length) % rightsData.length;
    }
</script>

<section class="sticky-viewport">
    <div class="glass-container">
        
        <header class="chart-header">
            <div class="header-left">
                <span class="step-indicator">{(currentIndex + 1).toString().padStart(2, '0')} / {rightsData.length.toString().padStart(2, '0')}</span>
                
                {#key currentRight.title}
                    <div class="text-wrapper" in:fly={{ x: -20, duration: 1000, opacity: 0 }}>
                        <h2>{currentRight.title}</h2>
                        <span class="subtitle">{currentRight.subtitle}</span>
                    </div>
                {/key}
            </div>
            
            <div class="header-right">

                
                <div class="nav-controls">
                    <button on:click={prevRight} aria-label="Previous">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
                    </button>
                    <button on:click={nextRight} aria-label="Next">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                    </button>
                </div>
                                <div class="legend">
                    <div class="legend-item"><span class="dot-sample men"></span> Men</div>
                    <div class="legend-item"><span class="dot-sample women"></span> Women</div>
                </div>
            </div>
        </header>

        <main class="chart-body">
            <div class="grid-lines">
                {#each timelineMarkers as marker}
                    <div class="grid-line" style="left: {yearToPosition(marker.year)}%;">
                        <span class="grid-year">{marker.name}</span>
                    </div>
                {/each}
            </div>

            <div class="rows-container">
                {#each countries as country}
                    {@const d = currentRight.data[country]}
                    <div class="country-row">
                        <div class="country-meta">
                            <span class="flag">{countryFlags[country]}</span>
                            <span class="name">{country}</span>
                        </div>
                        
                        <div class="track">
                            {#if d && d.w}
                                {#if d.m}
                                    <div class="gap-line" 
                                         style="left: {yearToPosition(d.m)}%; width: {getGapWidth(d.m, d.w)}%;">
                                    </div>

                                    <div class="data-point-wrapper men-wrapper" 
                                         style="left: {yearToPosition(d.m)}%;">
                                        <div class="data-point men-point"></div>
                                        <span class="year-label below">{d.m === 1600 ? '<1600' : d.m}</span>
                                    </div>
                                {/if}
                                
                                <div class="data-point-wrapper women-wrapper" 
                                     style="left: {yearToPosition(d.w)}%;">
                                    <div class="data-point women-point"></div>
                                    <span class="year-label above">{d.w}</span>
                                </div>
                            {:else}
                                <span class="no-data">Not yet achieved</span>
                            {/if}
                        </div>
                    </div>
                {/each}
            </div>
        </main>
    </div>
</section>

<style>
    /* Typography & Variables */
    :root {
        --glass-bg: rgba(255, 255, 255, 0.25);
        --glass-border: rgba(255, 255, 255, 0.4);
        --glass-shadow: 0 8px 32px 0 rgba(31, 38, 135, 0.1);
        --primary: #333;
        --accent: #e56d7c;
        --men-color: #6c757d;
        --font-serif: "Bookmania", "Georgia", serif;
        --font-sans: "Inter", -apple-system, BlinkMacSystemFont, sans-serif;
    }

    /* Layout Containers */
    .sticky-viewport {
        position: sticky;
        top: 0;
        width: 100%;
        height: 100vh;
        display: flex;
        align-items: center;
        justify-content: center;
        overflow: hidden;
        z-index: 100;
    }

    .glass-container {
        width: 90%;
        max-width: 1200px;
        background: var(--glass-bg);
        backdrop-filter: blur(16px);
        -webkit-backdrop-filter: blur(16px);
        border: 1px solid var(--glass-border);
        border-radius: 24px;
        padding: 3rem;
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
        min-height: 80px; /* Prevents height jumping */
    }

    .header-left {
        display: flex;
        flex-direction: column;
        gap: 0.5rem;
        flex: 1; /* Takes up all available space on left */
        position: relative;
    }

    .header-right {
        display: flex;
        flex-direction: column;
        align-items: flex-end;
        gap: 1rem;
        flex-shrink: 0; /* Prevents right side from shrinking */
        width: 200px; /* Fixed width for right side keeps legend stable */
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
    }

    .header-left h2 {
        font-family: var(--font-serif);
        font-size: 2.5rem;
        font-weight: 700;
        margin: 0;
        line-height: 1;
        color: var(--primary);
        white-space: nowrap;
    }

    .subtitle {
        font-family: var(--font-serif);
        font-size: 1.2rem;
        color: #555;
        font-style: italic;
        display: block;
        margin-top: 5px;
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
    .dot-sample.men { background: var(--men-color); }
    .dot-sample.women { background: var(--accent); }

    .nav-controls {
        display: flex;
        gap: 1rem;
    }

    button {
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
        transition: all 0.2s ease;
    }

    button:hover {
        background: white;
        transform: scale(1.05);
        box-shadow: 0 4px 12px rgba(0,0,0,0.05);
    }

    /* Chart Body & Grid */
    .chart-body { position: relative; padding-top: 1rem; }
    .grid-lines { position: absolute; top: 0; bottom: 0; left: 120px; right: 0; pointer-events: none; }
    .grid-line { position: absolute; height: 100%; border-left: 1px dashed rgba(0,0,0,0.1); }
    .grid-year { position: absolute; top: -25px; transform: translateX(-50%); font-size: 0.8rem; color: #888; font-family: var(--font-sans); }

    /* Rows */
    .rows-container { display: flex; flex-direction: column; gap: 1.5rem; }
    .country-row { display: flex; align-items: center; height: 32px; }
    .country-meta { width: 140px; display: flex; align-items: center; gap: 12px; flex-shrink: 0; }
    .flag { font-size: 1.5rem; }
    .name { font-family: var(--font-sans); font-weight: 600; font-size: 0.95rem; color: var(--primary); }
    .track { flex-grow: 1; height: 32px; position: relative; display: flex; align-items: center; }

    /* Data Visualization */
    .gap-line {
        position: absolute; height: 2px; top: 50%; transform: translateY(-50%);
        background: linear-gradient(to right, var(--men-color), var(--accent));
        opacity: 0.4; transition: all 0.6s cubic-bezier(0.22, 1, 0.36, 1);
    }

    .data-point-wrapper {
        position: absolute; transform: translateX(-50%);
        display: flex; flex-direction: column; align-items: center;
        transition: left 0.6s cubic-bezier(0.22, 1, 0.36, 1);
        cursor: pointer; z-index: 5;
    }

    .data-point { width: 16px; height: 16px; border-radius: 50%; transition: transform 0.2s ease; }
    .men-point { background: var(--men-color); width: 12px; height: 12px; opacity: 0.8; }
    .women-point { background: var(--accent); border: 3px solid rgba(255,255,255,0.8); box-shadow: 0 2px 8px rgba(229, 109, 124, 0.4); }

    .year-label {
        position: absolute; font-size: 0.85rem; font-weight: 700; opacity: 0;
        transition: all 0.2s ease; font-family: var(--font-sans);
        background: rgba(255,255,255,0.9); padding: 2px 6px; border-radius: 4px; pointer-events: none; white-space: nowrap;
    }
    
    .year-label.above { top: -25px; color: var(--accent); transform: translateY(5px); }
    .year-label.below { bottom: -25px; color: var(--men-color); transform: translateY(-5px); }

    .data-point-wrapper:hover { z-index: 10; }
    .data-point-wrapper:hover .data-point { transform: scale(1.3); }
    .data-point-wrapper:hover .year-label { opacity: 1; transform: translateY(0); }
    .no-data { font-size: 0.8rem; color: #999; font-style: italic; padding-left: 1rem; }

    @media (max-width: 768px) {
        .glass-container { padding: 1.5rem; width: 95%; }
        .header-left h2 { font-size: 1.5rem; white-space: normal; } /* Allow wrapping on mobile */
        .header-right { width: auto; align-items: flex-start; } /* Stack on mobile */
        .chart-header { flex-direction: column; align-items: flex-start; gap: 1rem; }
        .country-meta { width: 50px; }
        .name { display: none; }
        .grid-lines { left: 50px; }
        .legend { display: none; }
    }
</style>