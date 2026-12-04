/**
 * Section edge shapes. Each is a polyline across the top of a section, as
 * [x%, y px] points. The section is clipped to the shape and an orange stroke
 * traces it, so the previous section shows through above the line.
 */
export type EdgeShape = "slant-up" | "slant-down" | "notch" | "jagged" | "peak";

export const EDGE_HEIGHT = 64;

export const edgePoints: Record<EdgeShape, Array<[number, number]>> = {
  "slant-up": [
    [0, 58],
    [100, 6],
  ],
  "slant-down": [
    [0, 6],
    [100, 54],
  ],
  notch: [
    [0, 6],
    [74, 56],
    [100, 10],
  ],
  jagged: [
    [0, 30],
    [16, 44],
    [39, 18],
    [63, 40],
    [82, 12],
    [100, 26],
  ],
  peak: [
    [0, 48],
    [52, 8],
    [100, 40],
  ],
};

/** clip-path that keeps everything below the edge line. */
export function edgeClipPath(shape: EdgeShape): string {
  const points = edgePoints[shape].map(([x, y]) => `${x}% ${y}px`);
  return `polygon(${points.join(", ")}, 100% 100%, 0 100%)`;
}
