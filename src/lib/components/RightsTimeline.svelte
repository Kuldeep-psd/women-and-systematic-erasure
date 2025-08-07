<script>
	import { fade } from 'svelte/transition';

	// --- DATA FOR THE CHART ---
	// Each object represents a different right the user can cycle through.
	// The 'data' property holds the year the right was granted for each country.
	// 'null' means it hasn't happened or data is not applicable.
	const rightsData = [
		{
			title: 'Legal Personhood (End of Coverture)',
			data: {
				'United Kingdom': 1882,
				France: 1938,
				USA: 1900,
				Germany: 1900,
				Switzerland: 1988
			}
		},
		{
			title: 'Full Voting Rights',
			data: {
				'United Kingdom': 1928,
				France: 1944,
				USA: 1920,
				Germany: 1918,
				Switzerland: 1971
			}
		},
		{
			title: 'Financial Independence (Bank Accounts)',
			data: {
				'United Kingdom': 1975,
				France: 1965,
				USA: 1974,
				Germany: 1958,
				Switzerland: 1965
			}
		},
		{
			title: 'Criminalization of Marital Rape',
			data: {
				'United Kingdom': 1991,
				France: 1990,
				USA: 1993,
				Germany: 1997,
				Switzerland: 1992
			}
		},
		{
			title: 'Equal Pay Legislation',
			data: {
				'United Kingdom': 1970,
				France: 1972,
				USA: 1963,
				Germany: 1980,
				Switzerland: 1981
			}
		},
		{
			title: 'Women Head of State/Government',
			data: {
				'United Kingdom': 1979,
				France: 1991,
				USA: null,
				Germany: 2005,
				Switzerland: 1999
			}
		},
		{
			title: 'University Access',
			data: {
				'United Kingdom': 1878,
				France: 1861,
				USA: 1870,
				Germany: 1900,
				Switzerland: 1864
			}
		}
	];

	const countries = [
		{ name: 'United Kingdom', flag: '🇬🇧' },
		{ name: 'France', flag: '🇫🇷' },
		{ name: 'USA', flag: '🇺🇸' },
		{ name: 'Germany', flag: '🇩🇪' },
		{ name: 'Switzerland', flag: '🇨🇭' }
	];

	// --- STATE MANAGEMENT ---
	let currentIndex = 0;

	// Reactive declaration: these variables will automatically update whenever 'currentIndex' changes.
	$: currentRight = rightsData[currentIndex];
	$: currentTitle = currentRight.title;
	$: currentData = currentRight.data;

	// --- NAVIGATION FUNCTIONS ---
	function nextRight() {
		currentIndex = (currentIndex + 1) % rightsData.length;
	}

	function prevRight() {
		currentIndex = (currentIndex - 1 + rightsData.length) % rightsData.length;
	}

	// --- HELPER FUNCTION ---
	// Calculates the horizontal position of a marker based on its year.
	// The timeline spans from 1600 to 2000 (a 400-year range).
	function getPosition(year) {
		if (year === null || year < 1600) return -1;
		const timelineStart = 1600;
		const timelineEnd = 2000;
		const timelineDuration = timelineEnd - timelineStart;
		return ((year - timelineStart) / timelineDuration) * 100;
	}
</script>

<div class="chart-container">
	<div class="timeline-header">
		<div class="eras">
			<span>Renaissance</span>
			<span>Enlightenment</span>
			<span>Industrial Revolution</span>
			<span>Digital Age</span>
		</div>
		<div class="line"></div>
		<div class="years">
			<span>1600</span>
			<span>1700</span>
			<span>1800</span>
			<span>1900</span>
			<span>2000</span>
		</div>
	</div>

	<div class="chart-body">
		<div class="country-labels">
			{#each countries as country}
				<div class="country">{country.flag} {country.name}</div>
			{/each}
		</div>

		<div class="chart-grid">
			{#key currentTitle}
				<div class="markers-wrapper" in:fade={{ duration: 300, delay: 100 }} out:fade={{ duration: 150 }}>
					{#each countries as country, i}
						{@const year = currentData[country.name]}
						{@const position = getPosition(year)}

						{#if position !== -1}
							<div class="marker" style="top: {i * 20}%; left: {position}%;">
								<div class="marker-dot"></div>
								<span class="marker-label">{year}</span>
							</div>
						{/if}
					{/each}
				</div>
			{/key}
		</div>
	</div>

	<div class="chart-footer">
		<button on:click={prevRight} class="nav-arrow" aria-label="Previous right">←</button>
		<h2>{currentTitle}</h2>
		<button on:click={nextRight} class="nav-arrow" aria-label="Next right">→</button>
	</div>
</div>

<style>
	.chart-container {
		max-width: auto;
		margin: 4rem auto;
		padding: 2rem;
		background-color: #ffffff;
		border: 1px solid #e0e0e0;
		border-radius: 8px;
	}

	/* --- HEADER --- */
	.timeline-header {
		padding-left: 180px; /* Offset to align with chart grid */
		position: relative;
		margin-bottom: 1rem;
	}
	.timeline-header .eras,
	.timeline-header .years {
		display: flex;
		justify-content: space-between;
		font-size: 0.9rem;
		color: #555;
	}
	.timeline-header .eras {
		margin-bottom: 0.5rem;
	}
	.timeline-header .line {
		position: relative;
		height: 5px;
		background-color: #333;
	}
	.timeline-header .line::before,
	.timeline-header .line::after {
		content: '';
		position: absolute;
		top: 0;
		width: 5px;
		height: 5px;
		background-color: #333;
		border-radius: 50%;
	}
	.timeline-header .line::before {
		left: 0;
	}
	.timeline-header .line::after {
		right: 0;
	}

	/* --- BODY --- */
	.chart-body {
		display: flex;
	}
	.country-labels {
		width: 180px;
		flex-shrink: 0;
	}
	.country {
		height: 60px;
		display: flex;
		align-items: center;
		font-weight: 500;
		font-size: 1rem;
		padding-right: 1rem;
	}
	.chart-grid {
		flex-grow: 1;
		background-color: #f0f0f0;
		position: relative;
		border-radius: 4px;
	}
	.markers-wrapper {
		position: absolute;
		top: 0;
		left: 0;
		width: 100%;
		height: 100%;
	}

	/* --- MARKERS --- */
	.marker {
		position: absolute;
		transform: translate(-50%, -50%);
		display: flex;
		align-items: center;
		gap: 6px;
	}
	.marker-dot {
		width: 10px;
		height: 10px;
		background-color: #d32f2f;
		border-radius: 50%;
		border: 1px solid #fff;
	}
	.marker-label {
		font-size: 0.8rem;
		font-weight: 600;
		background-color: rgba(255, 255, 255, 0.7);
		padding: 2px 4px;
		border-radius: 3px;
	}

	/* --- FOOTER --- */
	.chart-footer {
		display: flex;
		justify-content: space-between;
		align-items: center;
		margin-top: 1.5rem;
	}
	.chart-footer h2 {
		font-size: 1.2rem;
		font-weight: 600;
		margin: 0;
		text-align: center;
	}
	.nav-arrow {
		font-size: 1.5rem;
		background: none;
		border: none;
		cursor: pointer;
		padding: 0 1rem;
		color: #555;
	}
	.nav-arrow:hover {
		color: #000;
	}
</style>