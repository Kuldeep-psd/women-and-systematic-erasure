<script>
  import { onMount } from 'svelte';

  export let portrait;
  export let name;
  export let decorative = false;
  export let eager = false;

  // Every portrait, including Ada, uses this same logical grid. Ada's source
  // contains 39 × 57 color blocks; its centered portrait crop intersects 49 rows.
  const columns = 39;
  const rows = 49;
  let container;
  let canvas;
  let ready = false;
  let failed = false;
  let mounted = false;
  let dispose = () => {};

  // Recover existing color blocks before sampling pixel artwork. Scaling Ada's
  // 240 × 360 raster directly would blend or skip its uneven 3–7 px block runs.
  function drawExistingPixels(context, image, crop) {
    const source = document.createElement('canvas');
    source.width = image.naturalWidth;
    source.height = image.naturalHeight;
    const sourceContext = source.getContext('2d', { willReadFrequently: true });
    if (!sourceContext) throw new Error('Canvas is unavailable');
    sourceContext.drawImage(image, 0, 0);
    const { data, width, height } = sourceContext.getImageData(0, 0, source.width, source.height);
    const differs = (a, b) => data[a] !== data[b] || data[a + 1] !== data[b + 1]
      || data[a + 2] !== data[b + 2] || data[a + 3] !== data[b + 3];
    function blockCenters(horizontal, start, length) {
      const size = horizontal ? width : height;
      const crossSize = horizontal ? height : width;
      const edges = [0];
      for (let position = 1; position < size; position++) {
        for (let cross = 0; cross < crossSize; cross++) {
          const offset = horizontal ? (cross * width + position) * 4 : (position * width + cross) * 4;
          if (differs(offset, offset - (horizontal ? 4 : width * 4))) {
            edges.push(position);
            break;
          }
        }
      }
      edges.push(size);
      return edges.slice(0, -1).flatMap((edge, index) => {
        const left = Math.max(edge, start);
        const right = Math.min(edges[index + 1], start + length);
        return left < right ? [Math.floor((left + right) / 2)] : [];
      });
    }
    const xs = blockCenters(true, crop.x, crop.width);
    const ys = blockCenters(false, crop.y, crop.height);
    const output = context.createImageData(columns, rows);
    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < columns; x++) {
        const sourceX = xs[Math.floor((x + 0.5) * xs.length / columns)];
        const sourceY = ys[Math.floor((y + 0.5) * ys.length / rows)];
        const sourceOffset = (sourceY * width + sourceX) * 4;
        output.data.set(data.subarray(sourceOffset, sourceOffset + 4), (y * columns + x) * 4);
      }
    }
    context.putImageData(output, 0, 0);
  }

  function loadPortrait(currentPortrait, immediately) {
    dispose();
    ready = false;
    failed = !currentPortrait?.src;
    if (failed) return;
    const target = canvas;
    const image = new Image();
    let disposed = false;
    let observer;

    image.onload = () => {
      if (disposed) return;
      const context = target.getContext('2d');
      if (!context) { failed = true; return; }
      const width = image.naturalWidth;
      const height = image.naturalHeight;
      const { x = 0.5, y = 0.5, zoom = 1 } = currentPortrait.crop ?? {};
      const cropWidth = Math.min(width, height * columns / rows) / Math.max(1, zoom);
      const cropHeight = cropWidth * rows / columns;
      const sourceX = Math.max(0, Math.min(width - cropWidth, x * width - cropWidth / 2));
      const sourceY = Math.max(0, Math.min(height - cropHeight, y * height - cropHeight / 2));
      try {
        if (currentPortrait.pixelated) {
          drawExistingPixels(context, image, { x: sourceX, y: sourceY, width: cropWidth, height: cropHeight });
        } else {
          context.imageSmoothingEnabled = true;
          context.imageSmoothingQuality = 'high';
          context.drawImage(image, sourceX, sourceY, cropWidth, cropHeight, 0, 0, columns, rows);
        }
        ready = true;
      } catch {
        failed = true;
      }
    };
    image.onerror = () => { if (!disposed) failed = true; };
    const load = () => { if (!disposed) image.src = currentPortrait.src; };
    if (immediately || typeof IntersectionObserver === 'undefined') load();
    else {
      observer = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) {
          observer.disconnect();
          load();
        }
      }, { rootMargin: '500px' });
      observer.observe(container);
    }
    dispose = () => {
      disposed = true;
      observer?.disconnect();
      image.onload = null;
      image.onerror = null;
    };
  }

  // The reading panel may reuse this component with another selected person.
  $: if (mounted) loadPortrait(portrait, eager);

  onMount(() => {
    mounted = true;
    return () => { mounted = false; dispose(); };
  });
</script>

<span
  bind:this={container}
  class="pixel-portrait"
  class:warm={portrait?.tone === 'warm'}
  role="img"
  aria-label={decorative ? undefined : `Pixelated portrait of ${name}`}
  aria-hidden={decorative}
>
  <canvas bind:this={canvas} width={columns} height={rows} class:ready aria-hidden="true"></canvas>
  {#if !ready}
    <span class="placeholder" aria-hidden="true">{failed ? name : ''}</span>
  {/if}
</span>

<style>
  .pixel-portrait {
    display: block;
    position: relative;
    width: 100%;
    aspect-ratio: 39 / 49;
    overflow: hidden;
    background: #e8dccb;
  }
  canvas {
    display: block;
    width: 100%;
    height: 100%;
    image-rendering: pixelated;
  }
  canvas { opacity: 0; }
  canvas.ready { opacity: 1; }
  .warm canvas { filter: sepia(0.65) saturate(0.8); }
  .placeholder {
    position: absolute;
    inset: 0;
    display: grid;
    place-items: center;
    padding: 1rem;
    font-size: 1.25rem;
    color: #4d4037;
    text-align: center;
  }
</style>
