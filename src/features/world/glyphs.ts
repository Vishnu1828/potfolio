/**
 * 5×5 block letters for the name in the world. "#" is a cube.
 * Rows run top to bottom as seen from the default camera.
 */
const GLYPHS: Record<string, string[]> = {
  V: ["#...#", "#...#", "#...#", ".#.#.", "..#.."],
  I: ["#####", "..#..", "..#..", "..#..", "#####"],
  S: [".####", "#....", ".###.", "....#", "####."],
  H: ["#...#", "#...#", "#####", "#...#", "#...#"],
  N: ["#...#", "##..#", "#.#.#", "#..##", "#...#"],
  U: ["#...#", "#...#", "#...#", "#...#", ".###."],
  R: ["####.", "#...#", "####.", "#..#.", "#...#"],
  " ": [".....", ".....", ".....", ".....", "....."],
};

export interface Block {
  x: number;
  z: number;
  /** Index of the letter the block belongs to (for colliders). */
  letter: number;
}

/**
 * Lays the text out as blocks on the ground plane, centred on the origin.
 * Returns every block plus one bounding box per letter.
 */
export function layoutText(text: string, size: number, gap: number) {
  const blocks: Block[] = [];
  const letters: Array<{ minX: number; maxX: number; minZ: number; maxZ: number }> = [];
  const letterWidth = 5 * size;
  const advance = letterWidth + gap;
  const total = text.length * advance - gap;
  let cursor = -total / 2;

  [...text].forEach((character, index) => {
    const rows = GLYPHS[character] ?? GLYPHS[" "]!;
    let minX = Infinity;
    let maxX = -Infinity;
    let minZ = Infinity;
    let maxZ = -Infinity;
    rows.forEach((row, rowIndex) => {
      [...row].forEach((cell, column) => {
        if (cell !== "#") return;
        const x = cursor + column * size + size / 2;
        const z = rowIndex * size - 2 * size;
        blocks.push({ x, z, letter: index });
        minX = Math.min(minX, x - size / 2);
        maxX = Math.max(maxX, x + size / 2);
        minZ = Math.min(minZ, z - size / 2);
        maxZ = Math.max(maxZ, z + size / 2);
      });
    });
    if (Number.isFinite(minX)) letters.push({ minX, maxX, minZ, maxZ });
    cursor += advance;
  });

  return { blocks, letters };
}
