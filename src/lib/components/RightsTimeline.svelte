<script>
    // --- Data ---
    // The dataset provided by the user, detailing milestones in women's rights across several countries.
    const rightsData = [
        {
            title: 'Legal Personhood (End of Coverture)',
            data: { 'United Kingdom': 1973, France: 1970, USA: 1970, Germany: 1977, Switzerland: 1988 }
        },
        {
            title: 'Full Voting Rights',
            data: { 'United Kingdom': 1928, France: 1944, USA: 1920, Germany: 1918, Switzerland: 1971 }
        },
        {
            title: 'Financial Independence (Bank Accounts)',
            data: { 'United Kingdom': 1975, France: 1965, USA: 1974, Germany: 1962, Switzerland: 1988 }
        },
        {
            title: 'Criminalization of Marital Rape',
            data: { 'United Kingdom': 1991, France: 1990, USA: 1993, Germany: 1997, Switzerland: 1992 }
        },
        {
            title: 'Equal Pay Legislation',
            data: { 'United Kingdom': 1970, France: 1972, USA: 1963, Germany: 1980, Switzerland: 1981 }
        },
        {
            title: 'Women Head of State/Government',
            data: { 'United Kingdom': 1979, France: 1991, USA: null, Germany: 2005, Switzerland: 1999 }
        },
        {
            title: 'University Access',
            data: { 'United Kingdom': 1878, France: 1861, USA: 1870, Germany: 1900, Switzerland: 1867 }
        }
    ];

    // --- State ---
    // The index of the currently displayed right in the `rightsData` array.
    let currentIndex = 0;

    // --- Reactive Computations ---
    // Automatically updates `currentRight` whenever `currentIndex` changes.
    $: currentRight = rightsData[currentIndex];
    $: countries = Object.keys(rightsData[0].data);

    // --- Constants for Timeline ---
    const minYear = 1600;
    const maxYear = 2000;
    const totalYears = maxYear - minYear;
    const timelineMarkers = [
        { name: 'Renaissance', year: 1600 },
        { name: 'Enlightenment', year: 1715 },
        { name: 'Industrial Revolution', year: 1840 },
        { name: 'Digital Age', year: 1975 }
    ];
    const countryFlags = {
        'United Kingdom': '🇬🇧',
        'France': '🇫🇷',
        'USA': '🇺🇸',
        'Germany': '🇩🇪',
        'Switzerland': '🇨🇭'
    };

    // --- Functions ---
    /**
     * Calculates the horizontal position (as a percentage) for a given year on the timeline.
     * @param {number} year - The year to position.
     * @returns {number} The left offset percentage.
     */
    function yearToPosition(year) {
        if (year === null || year < minYear) return -100; // Hide if no data or before timeline start
        if (year > maxYear) year = maxYear; // Cap at the max year
        return ((year - minYear) / totalYears) * 100;
    }

    /**
     * Navigates to the next right in the dataset.
     */
    function nextRight() {
        currentIndex = (currentIndex + 1) % rightsData.length;
    }

    /**
     * Navigates to the previous right in the dataset.
     */
    function prevRight() {
        currentIndex = (currentIndex - 1 + rightsData.length) % rightsData.length;
    }
</script>

<div class="timeline-container">
    <header class="timeline-header">
        <!-- Renders the main timeline with historical periods -->
        <div class="timeline-axis">
            {#each timelineMarkers as marker}
                <div class="marker-group" style="left: {yearToPosition(marker.year)}%;">
                    <span class="marker-label">{marker.name}</span>
                    <div class="marker-point"></div>
                </div>
            {/each}
        </div>
    </header>

    <main class="chart-grid">
        <!-- Renders the grid of countries and their corresponding data points -->
        {#each countries as country, i}
            <div class="country-row">
                <div class="country-label">
                    <span>{country}</span>
                    <span class="flag">{countryFlags[country]}</span>
                </div>
                <div class="data-track">
                    {#if currentRight.data[country] !== null}
                        <div 
                            class="data-point" 
                            style="left: {yearToPosition(currentRight.data[country])}%;"
                            title="{country}: {currentRight.data[country]}"
                        ></div>
                    {/if}
                </div>
            </div>
        {/each}
    </main>

    <footer class="timeline-footer">
        <!-- Renders the x-axis labels (years) -->
        <div class="year-labels">
            {#each [1600, 1700, 1800, 1900, 2000] as year}
                <span style="left: {yearToPosition(year)}%;">{year}</span>
            {/each}
        </div>

        <!-- Renders the navigation controls and the title of the current right -->
        <div class="navigation">
            <button on:click={prevRight} aria-label="Previous right">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>
            </button>
            <h2 class="right-title">{currentRight.title}</h2>
            <button on:click={nextRight} aria-label="Next right">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
            </button>
        </div>
    </footer>
</div>

<style>
    /* General Styling */
    :root {
        --bg-color: #fdfdfd;
        --text-color: #333;
        --border-color: #e0e0e0;
        --point-color: #e56d7c;
        --point-size: 18px;
        --font-family: 'Georgia', serif;
    }

    .timeline-container {
        font-family: var(--font-family);
        background-color: var(--bg-color);
        color: var(--text-color);
        max-width: 900px;
        margin: 2rem auto;
        padding: 2rem;
        border: 1px solid var(--border-color);
        border-radius: 12px;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.05);
    }

    /* Header and Timeline Axis */
    .timeline-header {
        padding: 0 2rem;
        margin-bottom: 1rem;
    }

    .timeline-axis {
        position: relative;
        width: 100%;
        height: 30px;
        border-bottom: 1px solid var(--text-color);
    }

    .marker-group {
        position: absolute;
        bottom: -8px; /* Aligns point with the axis */
        transform: translateX(-50%);
        text-align: center;
    }
    
    .marker-label {
        font-size: 0.8rem;
        color: #666;
        position: absolute;
        bottom: 15px;
        white-space: nowrap;
        transform: translateX(-50%);
        left: 50%;
    }

    .marker-point {
        width: 8px;
        height: 8px;
        background-color: var(--text-color);
        border-radius: 50%;
    }

    /* Main Chart Grid */
    .chart-grid {
        display: flex;
        flex-direction: column;
        gap: 0.5rem;
        padding: 0 2rem;
    }

    .country-row {
        display: grid;
        grid-template-columns: 120px 1fr;
        align-items: center;
        height: 50px;
        border-bottom: 1px solid var(--border-color);
    }
    
    .country-row:last-child {
        border-bottom: none;
    }

    .country-label {
        font-size: 1rem;
        font-weight: bold;
        display: flex;
        align-items: center;
        gap: 0.5rem;
    }
    
    .flag {
        font-size: 1.2rem;
    }

    .data-track {
        position: relative;
        width: 100%;
        height: 100%;
    }

    .data-point {
        position: absolute;
        top: 50%;
        width: var(--point-size);
        height: var(--point-size);
        background-color: var(--point-color);
        border-radius: 50%;
        transform: translate(-50%, -50%);
        transition: left 0.4s ease-in-out;
        cursor: pointer;
    }
    
    .data-point:hover {
        transform: translate(-50%, -50%) scale(1.2);
        box-shadow: 0 0 10px rgba(229, 109, 124, 0.7);
    }

    /* Footer and Labels */
    .timeline-footer {
        margin-top: 1rem;
        padding: 0 2rem;
    }
    
    .year-labels {
        position: relative;
        width: 100%;
        height: 20px;
        color: #888;
        font-size: 0.8rem;
    }
    
    .year-labels span {
        position: absolute;
        transform: translateX(-50%);
    }

    /* Navigation */
    .navigation {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-top: 2rem;
        user-select: none;
    }

    .right-title {
        font-size: 1.5rem;
        font-weight: normal;
        margin: 0;
        text-align: center;
        flex-grow: 1;
    }

    .navigation button {
        background: none;
        border: 1px solid var(--border-color);
        border-radius: 50%;
        width: 40px;
        height: 40px;
        cursor: pointer;
        display: flex;
        justify-content: center;
        align-items: center;
        color: #555;
        transition: background-color 0.2s, border-color 0.2s;
    }

    .navigation button:hover {
        background-color: #f0f0f0;
        border-color: #ccc;
    }
</style>
