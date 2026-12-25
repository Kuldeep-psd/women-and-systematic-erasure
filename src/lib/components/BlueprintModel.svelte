<script>
  import { onMount } from 'svelte';
  import { createBlueprintMesh } from '$lib/blueprint-meshes.js';

  export let kind = 'a';

  const modelNames = {
    a: 'articulated crash-test dummy',
    b: 'medicine bottle',
    c: 'respirator',
    d: 'smartphone'
  };

  let container;
  let canvas;
  let redraw;

  // Keep every angle in frame while letting tall objects use the available height.
  function normalizeMesh(mesh) {
    if (!mesh.vertices.length) return { vertices: [], edges: [], halfWidth: 1, halfHeight: 1 };

    const min = [Infinity, Infinity, Infinity];
    const max = [-Infinity, -Infinity, -Infinity];
    for (const vertex of mesh.vertices) {
      for (let axis = 0; axis < 3; axis += 1) {
        min[axis] = Math.min(min[axis], vertex[axis]);
        max[axis] = Math.max(max[axis], vertex[axis]);
      }
    }

    const center = min.map((value, axis) => (value + max[axis]) / 2);
    const centered = mesh.vertices.map((vertex) => vertex.map((value, axis) => value - center[axis]));
    const radius = Math.max(0.001, ...centered.map(([x, y, z]) => Math.hypot(x, y, z)));

    const vertices = centered.map((vertex) => vertex.map((value) => value / radius));
    const horizontalRadius = Math.max(0.01, ...vertices.map(([x, , z]) => Math.hypot(x, z)));
    const verticalRadius = Math.max(0.01, ...vertices.map(([, y]) => Math.abs(y)));
    const maximumDepth = horizontalRadius * Math.cos(0.1) + verticalRadius * Math.sin(0.1);
    const perspectiveMargin = 5.5 / (5.5 - maximumDepth);

    return {
      vertices,
      halfWidth: horizontalRadius * perspectiveMargin,
      halfHeight: (verticalRadius * Math.cos(0.1) + horizontalRadius * Math.sin(0.1)) * perspectiveMargin,
      edges: mesh.edges.filter(([start, end]) => centered[start] && centered[end])
    };
  }

  $: geometry = normalizeMesh(createBlueprintMesh(kind));
  $: if (geometry && redraw) redraw();

  onMount(() => {
    const context = canvas.getContext('2d');
    if (!context) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let rotationEnabled = !motionQuery.matches;
    let visible = true;
    let width = 0;
    let height = 0;
    let pixelRatio = 1;
    let angle = -0.38;
    let frameId = 0;
    let lastFrameTime = 0;
    let disposed = false;
    const tilt = -0.1;
    const cameraDistance = 5.5;
    const depthBuckets = 14;

    function draw() {
      if (disposed || !width || !height) return;

      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      context.clearRect(0, 0, width, height);

      const cosY = Math.cos(angle);
      const sinY = Math.sin(angle);
      const cosX = Math.cos(tilt);
      const sinX = Math.sin(tilt);
      const drawingHeight = Math.max(1, height);
      const scale = Math.min(width * 0.45 / geometry.halfWidth, drawingHeight * 0.48 / geometry.halfHeight);
      const originX = width / 2;
      const originY = drawingHeight / 2;

      const projected = geometry.vertices.map(([x, y, z]) => {
        const rotatedX = x * cosY + z * sinY;
        const turnedZ = -x * sinY + z * cosY;
        const rotatedY = y * cosX - turnedZ * sinX;
        const rotatedZ = y * sinX + turnedZ * cosX;
        const perspective = cameraDistance / (cameraDistance - rotatedZ);

        return [
          originX + rotatedX * scale * perspective,
          originY - rotatedY * scale * perspective,
          rotatedZ
        ];
      });

      // Draw far edges first, using their true rotated depth for line intensity.
      const buckets = Array.from({ length: depthBuckets }, () => []);
      const depths = projected.map(point => point[2]);
      const farDepth = Math.min(...depths);
      const depthRange = Math.max(0.01, Math.max(...depths) - farDepth);
      for (const [start, end] of geometry.edges) {
        const a = projected[start];
        const b = projected[end];
        const depth = Math.max(0, Math.min(1, ((a[2] + b[2]) / 2 - farDepth) / depthRange));
        const bucket = Math.min(depthBuckets - 1, Math.floor(depth * depthBuckets));
        buckets[bucket].push([a, b]);
      }

      context.lineCap = 'round';
      context.lineJoin = 'round';
      buckets.forEach((edges, index) => {
        if (!edges.length) return;
        const depth = index / (depthBuckets - 1);
        context.strokeStyle = `rgba(49, 90, 117, ${0.10 + depth * 0.77})`;
        context.lineWidth = 0.55 + depth * 0.55;
        context.beginPath();
        for (const [a, b] of edges) {
          context.moveTo(a[0], a[1]);
          context.lineTo(b[0], b[1]);
        }
        context.stroke();
      });
    }

    function animate(time) {
      frameId = 0;
      if (disposed || !rotationEnabled || !visible || document.hidden) return;
      if (lastFrameTime) {
        const elapsed = Math.min(64, time - lastFrameTime);
        angle = (angle + (elapsed / 22000) * Math.PI * 2) % (Math.PI * 2);
      }
      lastFrameTime = time;
      draw();
      frameId = requestAnimationFrame(animate);
    }

    function syncPlayback() {
      if (disposed) return;
      const shouldAnimate = rotationEnabled && visible && !document.hidden;
      if (shouldAnimate && !frameId) {
        lastFrameTime = 0;
        frameId = requestAnimationFrame(animate);
      } else if (!shouldAnimate && frameId) {
        cancelAnimationFrame(frameId);
        frameId = 0;
        lastFrameTime = 0;
      }
      if (visible && !document.hidden) draw();
    }

    function resize() {
      const rect = container.getBoundingClientRect();
      width = Math.max(0, rect.width);
      height = Math.max(0, rect.height);
      pixelRatio = Math.min(2, window.devicePixelRatio || 1);
      const nextWidth = Math.round(width * pixelRatio);
      const nextHeight = Math.round(height * pixelRatio);
      if (canvas.width !== nextWidth) canvas.width = nextWidth;
      if (canvas.height !== nextHeight) canvas.height = nextHeight;
      draw();
    }

    function updateMotionPreference() {
      rotationEnabled = !motionQuery.matches;
      syncPlayback();
    }

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);
    const intersectionObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      syncPlayback();
    }, { threshold: 0 });
    intersectionObserver.observe(container);

    redraw = draw;
    document.addEventListener('visibilitychange', syncPlayback);
    window.addEventListener('resize', resize, { passive: true });
    motionQuery.addEventListener('change', updateMotionPreference);
    resize();
    updateMotionPreference();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      document.removeEventListener('visibilitychange', syncPlayback);
      window.removeEventListener('resize', resize);
      motionQuery.removeEventListener('change', updateMotionPreference);
      redraw = undefined;
    };
  });
</script>

<div class="blueprint-model" bind:this={container}>
  <div
    class="model-image"
    role="img"
    aria-label="Three-dimensional wireframe model of a {modelNames[kind] || 'design object'}"
  >
    <canvas bind:this={canvas} aria-hidden="true"></canvas>
  </div>
</div>

<style>
  .blueprint-model {
    position: relative;
    width: 100%;
    height: 100%;
  }

  .model-image, canvas {
    display: block;
    width: 100%;
    height: 100%;
  }

</style>
