/**
 * Deterministic 2D Cartesian Reflection Verifier for Spatial Paper-Folding Items
 * & Idealized Frictionless Gear-Train Ratio Verifier
 *
 * Used to audit visual SVG diagrams in ElecPrep's independent 60-item GAN Practice Battery
 * (https://elecprep.com/gan-aptitude-test & https://elecprep.com/about#methodology).
 * MIT License · kverona LLC
 */

const ROUND_PRECISION = 1e6;

function snap(n) {
  const v = Math.round(n * ROUND_PRECISION) / ROUND_PRECISION;
  return Object.is(v, -0) ? 0 : v;
}

/**
 * Reflect a 2D point (x, y) across a crease axis on the unit square [0, 1] x [0, 1].
 *
 * Supported fold descriptors:
 * - { type: 'vertical', c: number }        -> line x = c, maps (x, y) -> (2c - x, y)
 * - { type: 'horizontal', c: number }      -> line y = c, maps (x, y) -> (x, 2c - y)
 * - { type: 'diag_main' }                  -> line y = x, maps (x, y) -> (y, x)
 * - { type: 'diag_anti' }                  -> line x + y = 1, maps (x, y) -> (1 - y, 1 - x)
 *
 * @param {{ x: number, y: number }} pt
 * @param {{ type: string, c?: number }} fold
 * @returns {{ x: number, y: number }}
 */
export function reflectPoint(pt, fold) {
  if (!fold || typeof pt?.x !== 'number' || typeof pt?.y !== 'number') {
    throw new TypeError('Valid point {x, y} and fold descriptor required');
  }
  switch (fold.type) {
    case 'vertical': {
      const c = fold.c ?? 0.5;
      return { x: snap(2 * c - pt.x), y: snap(pt.y) };
    }
    case 'horizontal': {
      const c = fold.c ?? 0.5;
      return { x: snap(pt.x), y: snap(2 * c - pt.y) };
    }
    case 'diag_main':
      return { x: snap(pt.y), y: snap(pt.x) };
    case 'diag_anti':
      return { x: snap(1 - pt.y), y: snap(1 - pt.x) };
    default:
      throw new RangeError(`Unsupported fold type: ${fold.type}`);
  }
}

/**
 * Unfold a sequence of folds in reverse order (last fold unfolded first) starting
 * from punched hole coordinates on the final folded layer.
 *
 * @param {Array<{ x: number, y: number }>} punches - Initial punched coordinates on folded sheet
 * @param {Array<{ type: string, c?: number }>} foldsInAppliedOrder - Folds in chronological folding order
 * @returns {Array<{ x: number, y: number }>} Deduplicated, lexicographically sorted coordinates on unfolded sheet
 */
export function unfoldHoles(punches, foldsInAppliedOrder) {
  let points = punches.map((p) => ({ x: snap(p.x), y: snap(p.y) }));
  for (let i = foldsInAppliedOrder.length - 1; i >= 0; i -= 1) {
    const fold = foldsInAppliedOrder[i];
    const next = [];
    for (const pt of points) {
      next.push(pt);
      next.push(reflectPoint(pt, fold));
    }
    const seen = new Set();
    points = [];
    for (const pt of next) {
      const key = `${pt.x},${pt.y}`;
      if (!seen.has(key)) {
        seen.add(key);
        points.push(pt);
      }
    }
  }
  return points.sort((a, b) => (a.x !== b.x ? a.x - b.x : a.y - b.y));
}

/**
 * Compute idealized frictionless external-mesh gear train output speed and direction.
 * Each external gear mesh reverses rotation direction (CW <-> CCW).
 *
 * @param {number[]} teethCounts - Teeth count of each gear in order [driver, ..., output]
 * @param {number} driverRpm - Input RPM (> 0)
 * @param {'CW'|'CCW'} driverDirection - Initial rotation direction
 * @returns {{ outputRpm: number, outputDirection: 'CW'|'CCW', intermediate: Array<{ gearIndex: number, teeth: number, rpm: number, direction: 'CW'|'CCW' }> }}
 */
export function verifyGearTrain(teethCounts, driverRpm, driverDirection = 'CW') {
  if (!Array.isArray(teethCounts) || teethCounts.length < 2) {
    throw new RangeError('Gear train requires at least 2 gears');
  }
  const intermediate = [];
  let rpm = driverRpm;
  let dir = driverDirection;
  for (let i = 0; i < teethCounts.length; i += 1) {
    const teeth = teethCounts[i];
    if (typeof teeth !== 'number' || teeth <= 0) {
      throw new RangeError('Each gear must have positive teeth count');
    }
    if (i > 0) {
      rpm = (rpm * teethCounts[i - 1]) / teeth;
      dir = dir === 'CW' ? 'CCW' : 'CW';
    }
    intermediate.push({ gearIndex: i, teeth, rpm: snap(rpm), direction: dir });
  }
  const last = intermediate[intermediate.length - 1];
  return { outputRpm: last.rpm, outputDirection: last.direction, intermediate };
}
