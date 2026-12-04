import { CanvasTexture, RepeatWrapping, SRGBColorSpace } from "three";

function canvasTexture(size: number, draw: (context: CanvasRenderingContext2D, size: number) => void) {
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const context = canvas.getContext("2d");
  if (context) draw(context, size);
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.wrapS = RepeatWrapping;
  texture.wrapT = RepeatWrapping;
  texture.anisotropy = 4;
  return texture;
}

/** Navy floor with small "+" marks, like a level editor grid. */
export function floorTexture(navy: string, mark: string) {
  return canvasTexture(256, (context, size) => {
    context.fillStyle = navy;
    context.fillRect(0, 0, size, size);
    context.strokeStyle = mark;
    context.lineWidth = 3;
    const c = size / 2;
    context.beginPath();
    context.moveTo(c - 9, c);
    context.lineTo(c + 9, c);
    context.moveTo(c, c - 9);
    context.lineTo(c, c + 9);
    context.stroke();
    context.globalAlpha = 0.25;
    context.lineWidth = 2;
    context.strokeRect(0, 0, size, size);
  });
}

/** Warm stone tiles with slightly varied colour and dark seams. */
export function tileTexture(base: string, seam: string) {
  return canvasTexture(512, (context, size) => {
    const tiles = 4;
    const step = size / tiles;
    context.fillStyle = seam;
    context.fillRect(0, 0, size, size);
    for (let row = 0; row < tiles; row += 1) {
      for (let column = 0; column < tiles; column += 1) {
        // Deterministic variation so every load looks the same.
        const shade = ((row * 7 + column * 13) % 5) / 5;
        context.fillStyle = base;
        context.globalAlpha = 1;
        context.fillRect(column * step + 3, row * step + 3, step - 6, step - 6);
        context.fillStyle = shade > 0.5 ? "#ffffff" : "#000000";
        context.globalAlpha = 0.04 + Math.abs(shade - 0.5) * 0.06;
        context.fillRect(column * step + 3, row * step + 3, step - 6, step - 6);
      }
    }
    context.globalAlpha = 1;
  });
}

/** Planks for crates. */
export function crateTexture(wood: string, dark: string) {
  return canvasTexture(128, (context, size) => {
    context.fillStyle = wood;
    context.fillRect(0, 0, size, size);
    context.fillStyle = dark;
    for (let i = 1; i < 4; i += 1) context.fillRect(0, (size / 4) * i - 2, size, 4);
    context.lineWidth = 10;
    context.strokeStyle = dark;
    context.strokeRect(5, 5, size - 10, size - 10);
  });
}
