<script>
  import { onMount } from 'svelte';
  import { scaleLinear, line, bisector, format } from 'd3';
  import cumulativeRows from '$lib/data/nobel-cumulative.json';

  export let activeIndex = 0;

  const stories = [
    { name: 'Lise Meitner', discovery: 1938, nobel: 1944 },
    { name: 'Rosalind Franklin', discovery: 1953, nobel: 1962 },
    { name: 'Chien-Shiung Wu', discovery: 1956, nobel: 1957 },
    { name: 'Jocelyn Bell Burnell', discovery: 1967, nobel: 1974 }
  ];
  const rows = [...cumulativeRows].sort((a, b) => a.year - b.year);
  const first = rows[0];
  const latest = rows[rows.length - 1];
  const nearestYear = bisector((row) => row.year).center;
  const integer = format(',d');
  const maximum = Math.max(...rows.flatMap((row) => [row.male, row.female]));

  let container;
  let chartSvg;
  let width = 640;
  let height = 480;
  let inspectedYear = null;
  let keyboardFocused = false;
  let previousIndex;

  $: story = stories[Math.max(0, Math.min(stories.length - 1, activeIndex))];
  $: if (activeIndex !== previousIndex) {
    inspectedYear = null;
    previousIndex = activeIndex;
  }
  $: compact = width < 430;
  $: margin = { left: compact ? 36 : 44, right: compact ? 13 : 22, top: 50, bottom: 37 };
  $: plotBottom = Math.max(margin.top + 40, height - margin.bottom);
  $: plotRight = Math.max(margin.left + 80, width - margin.right);
  $: x = scaleLinear().domain([first.year, latest.year]).range([margin.left, plotRight]);
  $: y = scaleLinear().domain([0, maximum]).nice(5).range([plotBottom, margin.top]);
  $: yTicks = y.ticks(height < 380 ? 4 : 5);
  $: xTicks = compact ? [first.year, 1940, 1980, latest.year] : [first.year, 1920, 1940, 1960, 1980, 2000, latest.year];
  $: malePath = line().x((row) => x(row.year)).y((row) => y(row.male))(rows);
  $: femalePath = line().x((row) => x(row.year)).y((row) => y(row.female))(rows);
  $: storyRow = rows[nearestYear(rows, story.discovery)];
  $: inspectionRow = rows[nearestYear(rows, inspectedYear ?? story.discovery)];
  $: inspecting = inspectedYear !== null && inspectionRow.year !== storyRow.year;
  $: inspectionDescription = `${inspectionRow.year}: ${integer(inspectionRow.male)} cumulative Nobel awards to men and ${integer(inspectionRow.female)} to women, excluding the Peace Prize.`;

  function inspectPointer(event) {
    const rect = chartSvg.getBoundingClientRect();
    const localX = (event.clientX - rect.left) * width / rect.width;
    const localY = (event.clientY - rect.top) * height / rect.height;
    if (localX < margin.left || localX > plotRight || localY < margin.top || localY > plotBottom) {
      if (!keyboardFocused) inspectedYear = null;
      return;
    }
    inspectedYear = rows[nearestYear(rows, x.invert(localX))].year;
  }

  function leavePointer(event) {
    if (event.pointerType === 'touch') return;
    if (!keyboardFocused) inspectedYear = null;
  }

  function inspectKeyboard(event) {
    inspectedYear = Number(event.currentTarget.value);
  }

  function handleKeydown(event) {
    if (event.key === 'Escape') {
      inspectedYear = null;
      event.preventDefault();
    }
  }

  onMount(() => {
    const resizeObserver = new ResizeObserver(([entry]) => {
      if (entry.contentRect.width > 0) width = Math.round(entry.contentRect.width);
      if (entry.contentRect.height > 0) height = Math.round(entry.contentRect.height);
    });
    resizeObserver.observe(container);
    return () => resizeObserver.disconnect();
  });
</script>

<div class="nobel-chart" class:keyboard-focused={keyboardFocused} bind:this={container}>
  <svg
    bind:this={chartSvg}
    viewBox="0 0 {width} {height}"
    role="img"
    aria-labelledby="nobel-chart-title nobel-chart-description"
    on:pointerdown={inspectPointer}
    on:pointermove={inspectPointer}
    on:pointerleave={leavePointer}
  >
    <title id="nobel-chart-title">Cumulative Nobel awards to men and women, {first.year}–{latest.year}, excluding the Peace Prize</title>
    <desc id="nobel-chart-description">
      Two lines compare cumulative awards to individual recipients. Shared-prize
      recipients each count once, and repeat winners count again. In {latest.year},
      the totals are {integer(latest.male)} awards to men and {integer(latest.female)} to women.
      The rose guide marks {story.name}'s discovery year, {story.discovery};
      the related Nobel Prize was awarded in {story.nobel}.
      A keyboard-accessible year selector follows the chart.
    </desc>

    <g class="legend">
      <line x1={margin.left} x2={margin.left + 13} y1="12" y2="12" class="men-line" />
      <text x={margin.left + 20} y="16">Men <tspan class="count">{integer(inspectionRow.male)}</tspan></text>
      <line x1={margin.left + (compact ? 102 : 125)} x2={margin.left + (compact ? 115 : 138)} y1="12" y2="12" class="women-line" />
      <text x={margin.left + (compact ? 122 : 145)} y="16">Women <tspan class="count">{integer(inspectionRow.female)}</tspan></text>
      <text x={plotRight} y="16" text-anchor="end" class="inspection-year">{inspectionRow.year}</text>
    </g>

    <text x={margin.left} y="39" class="axis-label">Cumulative awards</text>

    <g class="grid">
      {#each yTicks as tick}
        <line x1={margin.left} x2={plotRight} y1={y(tick)} y2={y(tick)} class:baseline={tick === 0} />
        <text x={margin.left - 9} y={y(tick)} dy="0.32em" text-anchor="end">{integer(tick)}</text>
      {/each}
    </g>

    <g class="x-axis">
      {#each xTicks as tick}
        <line x1={x(tick)} x2={x(tick)} y1={plotBottom} y2={plotBottom + 5} />
        <text
          x={x(tick)}
          y={plotBottom + 21}
          text-anchor={tick === first.year ? 'start' : tick === latest.year ? 'end' : 'middle'}
        >{tick}</text>
      {/each}
    </g>

    <line x1={x(storyRow.year)} x2={x(storyRow.year)} y1={margin.top} y2={plotBottom} class="story-guide" />
    <path d={malePath} class="data-line men-line" />
    <path d={femalePath} class="data-line women-line" />

    <g class="story-points">
      <circle cx={x(storyRow.year)} cy={y(storyRow.male)} r="4" class="men-point" />
      <circle cx={x(storyRow.year)} cy={y(storyRow.female)} r="4" class="women-point" />
    </g>

    {#if inspecting}
      <g class="inspection">
        <line x1={x(inspectionRow.year)} x2={x(inspectionRow.year)} y1={margin.top} y2={plotBottom} />
        <circle cx={x(inspectionRow.year)} cy={y(inspectionRow.male)} r="3.5" class="men-point" />
        <circle cx={x(inspectionRow.year)} cy={y(inspectionRow.female)} r="3.5" class="women-point" />
      </g>
    {/if}
  </svg>

  <input
    class="year-selector"
    type="range"
    min={first.year}
    max={latest.year}
    step="1"
    value={inspectionRow.year}
    aria-label="Inspect cumulative Nobel awards by year"
    aria-valuetext={inspectionDescription}
    aria-describedby="nobel-keyboard-help"
    on:input={inspectKeyboard}
    on:keydown={handleKeydown}
    on:focus={() => { keyboardFocused = true; }}
    on:blur={() => { keyboardFocused = false; inspectedYear = null; }}
  />
  <p id="nobel-keyboard-help" class="keyboard-help" class:visible={keyboardFocused}>
    ← → year · Home / End jump · Esc returns
  </p>
</div>

<style>
  .nobel-chart {
    position: relative;
    width: 100%;
    height: 100%;
    min-width: 0;
    color: #4b4b50;
    font-family: Arial, Helvetica, sans-serif;
  }

  svg {
    display: block;
    width: 100%;
    height: 100%;
    overflow: visible;
    font-family: Arial, Helvetica, sans-serif;
  }

  text { fill: currentColor; }
  .legend text { font-size: 12px; }
  .count { font-weight: 600; font-variant-numeric: tabular-nums; }
  .inspection-year { fill: #79747a; font-size: 11.5px; font-variant-numeric: tabular-nums; }
  .axis-label { font-size: 10.5px; fill: #77717a; }
  .grid text, .x-axis text { font-size: 11px; fill: #747078; font-variant-numeric: tabular-nums; }
  .grid line { stroke: #817882; stroke-opacity: 0.14; stroke-width: 1; }
  .grid .baseline { stroke-opacity: 0.27; }
  .x-axis line { stroke: #817882; stroke-opacity: 0.3; stroke-width: 1; }
  .data-line { fill: none; stroke-width: 2.5; stroke-linecap: round; stroke-linejoin: round; }
  .men-line { stroke: #94a3b8; }
  .women-line { stroke: #e56d7c; }
  .legend line { stroke-width: 2.5; stroke-linecap: round; }
  .story-guide { stroke: #bd6977; stroke-opacity: 0.45; stroke-width: 1; stroke-dasharray: 3 5; }
  .men-point { fill: #94a3b8; stroke: #fff5e6; stroke-width: 1.5; }
  .women-point { fill: #e56d7c; stroke: #fff5e6; stroke-width: 1.5; }
  .inspection > line { stroke: #65636a; stroke-width: 1; stroke-opacity: 0.4; }

  .year-selector {
    position: absolute;
    top: 50%;
    left: 50%;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    white-space: nowrap;
    border: 0;
  }

  .keyboard-focused { outline: 2px solid #a14150; outline-offset: 6px; }
  .keyboard-help {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    margin: 0;
    font: 10px/1.4 Arial, Helvetica, sans-serif;
    color: #5f5963;
  }

  .keyboard-help.visible {
    top: calc(100% + 4px);
    left: 0;
    right: 0;
    width: auto;
    height: auto;
    overflow: visible;
    clip: auto;
    text-align: center;
  }
</style>
