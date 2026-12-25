// Small, dependency-free quad/contour meshes for the rotating blueprint studies.
// X is horizontal, Y points up, and positive Z is the front of an object.
const TAU = Math.PI * 2;

const add = (a, b) => a.map((v, i) => v + b[i]);
const sub = (a, b) => a.map((v, i) => v - b[i]);
const mul = (a, scale) => a.map(v => v * scale);
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const unit = a => mul(a, 1 / (Math.hypot(...a) || 1));
const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);

function meshBuilder() {
  const vertices = [];
  const edges = [];
  const vertexKeys = new Map();
  const edgeKeys = new Set();
  const vertex = point => {
    const key = point.map(v => Math.round(v * 1e7)).join(',');
    if (vertexKeys.has(key)) return vertexKeys.get(key);
    const id = vertices.length;
    vertices.push(point);
    vertexKeys.set(key, id);
    return id;
  };
  const edge = (a, b) => {
    if (a === b) return;
    const key = a < b ? `${a}:${b}` : `${b}:${a}`;
    if (edgeKeys.has(key)) return;
    edgeKeys.add(key);
    edges.push([a, b]);
  };
  const grid = (rings, close = true) => {
    rings.forEach((ring, row) => ring.forEach((id, column) => {
      if (column + 1 < ring.length) edge(id, ring[column + 1]);
      else if (close) edge(id, ring[0]);
      if (row) edge(id, rings[row - 1][column]);
    }));
    return rings;
  };
  const lathe = (profile, slices = 16, center = [0, 0, 0], orient = p => p) => {
    const rings = profile.map(([y, rx, rz = rx]) => Array.from({ length: slices }, (_, i) => {
      const t = i / slices * TAU;
      return vertex(add(orient([Math.cos(t) * rx, y, Math.sin(t) * rz]), center));
    }));
    return grid(rings);
  };
  const ellipsoid = (center, radii, slices = 12, rows = 7) => {
    const profile = Array.from({ length: rows + 1 }, (_, i) => {
      const t = i / rows * Math.PI;
      return [-Math.cos(t) * radii[1], Math.sin(t) * radii[0], Math.sin(t) * radii[2]];
    });
    return lathe(profile, slices, center);
  };
  const tube = (points, radii, sides = 8, depthScale = 1) => {
    let previousU;
    const closed = Math.hypot(...sub(points[0], points.at(-1))) < 1e-6;
    const rings = points.map((point, i) => {
      const before = closed && (i === 0 || i === points.length - 1) ? points.at(-2) : points[Math.max(i - 1, 0)];
      const after = closed && (i === 0 || i === points.length - 1) ? points[1] : points[Math.min(i + 1, points.length - 1)];
      const tangent = unit(sub(after, before));
      const reference = Math.abs(tangent[2]) < 0.92 ? [0, 0, 1] : [0, 1, 0];
      // Parallel-transport the section basis instead of switching axes around
      // a bend, which would twist a clean strap grid into crossing diagonals.
      const projected = previousU && sub(previousU, mul(tangent, previousU.reduce((sum, value, axis) => sum + value * tangent[axis], 0)));
      const u = projected && Math.hypot(...projected) > 1e-6 ? unit(projected) : unit(cross(tangent, reference));
      const v = unit(cross(tangent, u));
      previousU = u;
      const r = Array.isArray(radii) ? radii[i] : radii;
      return Array.from({ length: sides }, (_, j) => {
        const t = j / sides * TAU;
        return vertex(add(point, add(mul(u, Math.cos(t) * r), mul(v, Math.sin(t) * r * depthScale))));
      });
    });
    return grid(rings);
  };
  const limb = (start, end, r1, r2, sides = 6) => {
    const points = [0, 0.12, 0.88, 1].map(t => mix(start, end, t));
    return tube(points, [r1 * 0.68, r1, r2, r2 * 0.65], sides, 0.9);
  };
  const roundedBox = (width, height, depth, radius, center = [0, 0, 0], segments = 4, orient = p => p, bevel = Math.min(depth * 0.22, 0.035)) => {
    const perimeter = inset => {
      const w = width / 2 - inset;
      const h = height / 2 - inset;
      const r = Math.max(0.006, radius - inset);
      const corners = [[w - r, h - r, 0], [-w + r, h - r, Math.PI / 2], [-w + r, -h + r, Math.PI], [w - r, -h + r, Math.PI * 1.5]];
      return corners.flatMap(([x, y, offset]) => Array.from({ length: segments + 1 }, (_, i) => {
        const angle = offset + i / segments * Math.PI / 2;
        return [x + r * Math.cos(angle), y + r * Math.sin(angle)];
      }));
    };
    const sections = [[-depth / 2, bevel], [-depth / 2 + bevel, 0], [depth / 2 - bevel, 0], [depth / 2, bevel]];
    return grid(sections.map(([z, inset]) => perimeter(inset).map(([x, y]) => vertex(add(orient([x, y, z]), center)))));
  };
  const finish = () => {
    const min = [0, 1, 2].map(axis => Math.min(...vertices.map(p => p[axis])));
    const max = [0, 1, 2].map(axis => Math.max(...vertices.map(p => p[axis])));
    const center = min.map((v, i) => (v + max[i]) / 2);
    const scale = 3.5 / Math.max(...max.map((v, i) => v - min[i]));
    return { vertices: vertices.map(p => mul(sub(p, center), scale)), edges };
  };
  return { vertex, edge, grid, lathe, ellipsoid, tube, limb, roundedBox, finish };
}

function crashDummy(m) {
  // The shell is assembled from elliptical rib sections around a central spine.
  m.lathe([
    [0.14, 0.36, 0.22], [0.25, 0.43, 0.27], [0.42, 0.49, 0.29],
    [0.59, 0.53, 0.30], [0.76, 0.54, 0.29], [0.91, 0.51, 0.26],
    [1.04, 0.43, 0.21], [1.09, 0.23, 0.16]
  ], 10);
  m.lathe([[1.08, 0.12], [1.14, 0.13], [1.21, 0.12], [1.27, 0.13], [1.33, 0.12]], 8);
  m.lathe([
    [1.30, 0.12, 0.16], [1.35, 0.22, 0.22], [1.46, 0.29, 0.27],
    [1.62, 0.31, 0.28], [1.78, 0.29, 0.27], [1.92, 0.21, 0.21], [1.98, 0, 0]
  ], 10);
  // Face plate, protruding nose, and ear housings read from oblique views too.
  m.roundedBox(0.35, 0.21, 0.035, 0.07, [0, 1.61, 0.27], 1);
  m.ellipsoid([0, 1.54, 0.30], [0.065, 0.10, 0.09], 6, 3);
  for (const side of [-1, 1]) {
    m.ellipsoid([side * 0.30, 1.61, 0], [0.035, 0.09, 0.075], 6, 3);
  }
  // Flexible abdominal stack and the cast pelvic block.
  m.lathe([[-0.12, 0.25, 0.20], [-0.07, 0.29, 0.22], [0, 0.27, 0.20], [0.08, 0.30, 0.22], [0.14, 0.28, 0.20]], 8);
  m.lathe([[-0.48, 0.20, 0.18], [-0.40, 0.38, 0.24], [-0.29, 0.44, 0.27], [-0.17, 0.39, 0.26], [-0.11, 0.30, 0.22]], 10);
  for (const side of [-1, 1]) {
    const shoulder = [side * 0.59, 0.91, 0];
    const elbow = [side * 0.73, 0.17, 0.035];
    const wrist = [side * 0.76, -0.47, 0.11];
    m.ellipsoid(shoulder, [0.16, 0.17, 0.18], 6, 3);
    m.limb([side * 0.61, 0.80, 0], [side * 0.73, 0.27, 0.035], 0.14, 0.115);
    m.ellipsoid(elbow, [0.13, 0.13, 0.15], 6, 3);
    m.limb([side * 0.73, 0.07, 0.045], [side * 0.76, -0.41, 0.10], 0.13, 0.085);
    m.ellipsoid(wrist, [0.085, 0.085, 0.09], 6, 3);
    m.roundedBox(0.19, 0.28, 0.14, 0.055, [side * 0.77, -0.66, 0.12], 1);
    // An opposed thumb gives the hand a recognizable volume without fine clutter.
    m.limb([side * 0.68, -0.58, 0.15], [side * 0.64, -0.71, 0.22], 0.045, 0.033, 4);
    const hip = [side * 0.25, -0.44, 0];
    const knee = [side * 0.28, -1.30, 0.03];
    m.ellipsoid(hip, [0.18, 0.17, 0.19], 6, 3);
    m.limb([side * 0.25, -0.56, 0], [side * 0.28, -1.15, 0.03], 0.20, 0.15, 8);
    m.ellipsoid(knee, [0.16, 0.16, 0.19], 6, 3);
    m.limb([side * 0.28, -1.45, 0.02], [side * 0.28, -2.04, -0.025], 0.16, 0.10, 8);
    m.ellipsoid([side * 0.28, -2.10, -0.025], [0.105, 0.105, 0.12], 6, 3);
    m.roundedBox(0.29, 0.18, 0.49, 0.065, [side * 0.28, -2.22, 0.11], 2);
  }
  // Instrument mounting pads at the sternum and on the back of the pelvis.
  m.lathe([[-0.022, 0.085], [0.022, 0.085]], 10, [0, 0.69, 0.304], p => [p[0], p[2], p[1]]);
}

function medicineBottle(m) {
  // Glass bottle: rounded heel, cylindrical body, shoulder, and narrower neck.
  m.lathe([
    [-1.48, 0.58], [-1.45, 0.66], [-1.38, 0.70], [-1.18, 0.70],
    [-0.94, 0.70], [-0.70, 0.70], [-0.46, 0.70], [-0.22, 0.70],
    [0.02, 0.70], [0.24, 0.70], [0.43, 0.69], [0.56, 0.64],
    [0.67, 0.55], [0.79, 0.43], [0.88, 0.40], [1.04, 0.40]
  ], 24);
  // Concentric heel/base contours give the object a closed underside.
  m.lathe([[-1.48, 0.58], [-1.48, 0.43], [-1.48, 0.20], [-1.48, 0]], 24);
  // Thin wrapping label, with its two edges and shallow physical thickness.
  m.lathe([[-1.10, 0.702], [-1.08, 0.716], [0.19, 0.716], [0.21, 0.702]], 24);
  // Cap ribs are real alternating radial ridges, not a flat symbol.
  const capProfile = [[0.95, 0.46], [1.00, 0.50], [1.28, 0.50], [1.34, 0.46]];
  const capRings = capProfile.map(([y, r], row) => Array.from({ length: 48 }, (_, i) => {
    const t = i / 48 * TAU;
    const ridge = row === 1 || row === 2 ? (i % 2 ? -0.012 : 0.012) : 0;
    return m.vertex([Math.cos(t) * (r + ridge), y, Math.sin(t) * (r + ridge)]);
  }));
  m.grid(capRings);
  m.lathe([[1.34, 0.46], [1.355, 0.34], [1.355, 0.16], [1.355, 0]], 24);
  // A raised medical cross sits on the label's front tangent.
  m.roundedBox(0.105, 0.37, 0.022, 0.009, [0, -0.26, 0.724], 1);
  m.roundedBox(0.36, 0.105, 0.022, 0.009, [0, -0.26, 0.724], 1);
  // Three shallow embossed label rules; they share the curved bottle surface.
  for (const y of [-0.61, -0.74, -0.87]) {
    const points = Array.from({ length: 9 }, (_, i) => {
      const theta = Math.PI / 2 - 0.44 + i / 8 * 0.88;
      return [Math.cos(theta) * 0.724, y, Math.sin(theta) * 0.724];
    });
    m.tube(points, 0.011, 4);
  }
}

function respirator(m) {
  // A cup shell made from concentric elliptical surface grids. The upper edge
  // narrows at the nose; its rear surface and seal remain visible in rotation.
  const shellPoint = (r, theta, inner) => {
    const sine = Math.sin(theta);
    const x = Math.cos(theta) * r * 1.13 * (1 - 0.10 * sine);
    const y = sine * r * (sine > 0 ? 1.0 : 0.94);
    const nose = Math.max(0, sine) ** 8 * r ** 5 * 0.15;
    const z = 0.10 + (1 - r * r) * 0.70 + nose - (inner ? 0.065 : 0);
    return [x, y, z];
  };
  const makeShell = (steps, inner) => m.grid(Array.from({ length: steps + 1 }, (_, row) =>
    Array.from({ length: 32 }, (_, column) => m.vertex(shellPoint(row / steps, column / 32 * TAU, inner)))
  ));
  const front = makeShell(9, false);
  const back = makeShell(4, true);
  front.at(-1).forEach((id, i) => m.edge(id, back.at(-1)[i]));
  // Rolled edge seals and the molded metal nose bridge have real cross sections.
  const perimeter = Array.from({ length: 33 }, (_, i) => shellPoint(1, i / 32 * TAU, false));
  m.tube(perimeter, 0.025, 4);
  const bridge = Array.from({ length: 11 }, (_, i) => {
    const t = Math.PI / 2 - 0.52 + i / 10 * 1.04;
    const point = shellPoint(0.88, t, false);
    return [point[0], point[1], point[2] + 0.025];
  });
  m.tube(bridge, 0.034, 4, 0.40);
  // Elastic loops sweep around the back, joined to the shell at the temples.
  for (const y of [0.47, -0.41]) {
    const radius = 1.13 * Math.sqrt(1 - (y / 1.05) ** 2);
    const points = Array.from({ length: 19 }, (_, i) => {
      const t = i / 18 * Math.PI;
      return [-Math.cos(t) * radius, y + Math.sin(t) * 0.08, 0.10 - Math.sin(t) * 1.15];
    });
    m.tube(points, 0.025, 4, 0.65);
  }
  // Exhalation-valve housing and grille on the domed front.
  m.lathe([[-0.03, 0.23], [0.01, 0.27], [0.07, 0.27], [0.11, 0.23], [0.11, 0.17]], 16, [0, -0.12, 0.79], p => [p[0], p[2], p[1]]);
  for (let i = -2; i <= 2; i++) {
    const y = -0.12 + i * 0.065;
    const x = Math.sqrt(0.17 ** 2 - (i * 0.065) ** 2);
    m.tube([[-x, y, 0.90], [x, y, 0.90]], 0.009, 4);
  }
}

function smartphone(m) {
  m.roundedBox(1.56, 3.16, 0.22, 0.20, [0, 0, 0], 6);
  // Front and rear glass sit within the chamfered enclosure.
  m.roundedBox(1.43, 3.00, 0.022, 0.15, [0, 0, 0.116], 6);
  m.roundedBox(1.43, 3.00, 0.022, 0.15, [0, 0, -0.116], 6);
  m.roundedBox(0.44, 0.08, 0.018, 0.039, [-0.035, 1.36, 0.137], 3);
  m.lathe([[-0.013, 0.03], [0.013, 0.03]], 12, [0.25, 1.36, 0.138], p => [p[0], p[2], p[1]]);
  // Rear camera island: three stepped optical barrels and flash.
  m.roundedBox(0.67, 0.88, 0.08, 0.16, [-0.36, 0.95, -0.164], 4);
  for (const [x, y] of [[-0.51, 1.14], [-0.22, 0.95], [-0.51, 0.76]]) {
    m.lathe([[-0.037, 0.125], [-0.020, 0.145], [0.020, 0.145], [0.035, 0.108], [0.036, 0.066]], 12, [x, y, -0.22], p => [p[0], p[2], -p[1]]);
  }
  m.lathe([[-0.01, 0.05], [0.015, 0.05], [0.02, 0.035]], 10, [-0.22, 1.21, -0.221], p => [p[0], p[2], -p[1]]);
  // Side buttons have their own extruded rounded housings.
  m.roundedBox(0.07, 0.34, 0.10, 0.026, [0.805, 0.50, 0], 2);
  m.roundedBox(0.07, 0.25, 0.10, 0.026, [-0.805, 0.62, 0], 2);
  m.roundedBox(0.07, 0.25, 0.10, 0.026, [-0.805, 0.27, 0], 2);
  // USB opening and speaker bores are visible from the bottom of the volume.
  m.roundedBox(0.28, 0.072, 0.035, 0.031, [0, -1.588, 0], 3, p => [p[0], p[2], p[1]]);
  for (const side of [-1, 1]) {
    for (const x of [0.30, 0.39, 0.48]) {
      m.lathe([[-0.012, 0.020], [0.012, 0.020]], 8, [side * x, -1.585, 0]);
    }
  }
}

export function createBlueprintMesh(kind) {
  const builder = meshBuilder();
  const model = { a: crashDummy, b: medicineBottle, c: respirator, d: smartphone }[kind];
  if (!model) throw new RangeError(`Unknown blueprint mesh: ${kind}`);
  model(builder);
  return builder.finish();
}
