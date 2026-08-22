import * as THREE from "three";
import type { Poster } from "@/data/types";

const PALETTES: [string, string][] = [
  ["#0b3d66", "#3b9ae1"],
  ["#124876", "#4c9a5a"],
  ["#0b3d66", "#f5a623"],
  ["#1c5c92", "#3e8449"],
];

const WIDTH = 600;
const HEIGHT = 800;

export function createPosterTexture(poster: Poster, index: number): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = WIDTH;
  canvas.height = HEIGHT;
  const ctx = canvas.getContext("2d");
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;

  if (!ctx) {
    return texture;
  }
  const context = ctx;

  const [colorA, colorB] = PALETTES[index % PALETTES.length];

  function paintBackground(image?: HTMLImageElement) {
    const gradient = context.createLinearGradient(0, 0, WIDTH, HEIGHT);
    gradient.addColorStop(0, colorA);
    gradient.addColorStop(1, colorB);
    context.fillStyle = gradient;
    context.fillRect(0, 0, WIDTH, HEIGHT);

    if (image) {
      drawImageCover(context, image, WIDTH, HEIGHT);
    }
  }

  function paintPoster(image?: HTMLImageElement) {
    paintBackground(image);

    // dot texture
    context.fillStyle = "rgba(255,255,255,0.10)";
    for (let y = 12; y < HEIGHT; y += 24) {
      for (let x = 12; x < WIDTH; x += 24) {
        context.beginPath();
        context.arc(x, y, 1.4, 0, Math.PI * 2);
        context.fill();
      }
    }

    // bottom scrim for text legibility
    const scrim = context.createLinearGradient(0, HEIGHT * 0.52, 0, HEIGHT);
    scrim.addColorStop(0, "rgba(6,28,48,0)");
    scrim.addColorStop(1, "rgba(6,28,48,0.9)");
    context.fillStyle = scrim;
    context.fillRect(0, HEIGHT * 0.52, WIDTH, HEIGHT * 0.48);

    // title
    context.fillStyle = "#ffffff";
    context.textAlign = "center";
    context.font = "700 42px Georgia, 'Times New Roman', serif";
    wrapText(context, poster.title, WIDTH / 2, HEIGHT * 0.76, WIDTH - 90, 48, 3);

    // caption
    if (poster.caption) {
      context.font = "400 21px 'Segoe UI', Arial, sans-serif";
      context.fillStyle = "rgba(255,255,255,0.82)";
      wrapText(context, poster.caption, WIDTH / 2, HEIGHT * 0.92, WIDTH - 110, 27, 2);
    }

    // frame
    context.strokeStyle = "rgba(255,255,255,0.35)";
    context.lineWidth = 6;
    context.strokeRect(3, 3, WIDTH - 6, HEIGHT - 6);

    texture.needsUpdate = true;
  }

  paintPoster();

  loadPosterImage(poster.image, (image) => paintPoster(image), () => paintPoster());

  return texture;
}

function loadPosterImage(
  src: string | undefined,
  onLoad: (image: HTMLImageElement) => void,
  onError: () => void
) {
  const fallbackSrc = "/images/poster/images.jpg";
  const primarySrc = src || fallbackSrc;

  function load(imageSrc: string, canFallback: boolean) {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => onLoad(img);
    img.onerror = () => {
      if (canFallback && imageSrc !== fallbackSrc) {
        load(fallbackSrc, false);
        return;
      }
      onError();
    };
    img.src = imageSrc;
  }

  load(primarySrc, true);
}

function drawImageCover(
  ctx: CanvasRenderingContext2D,
  image: HTMLImageElement,
  width: number,
  height: number
) {
  const imageRatio = image.naturalWidth / image.naturalHeight;
  const canvasRatio = width / height;
  const sourceWidth =
    imageRatio > canvasRatio ? image.naturalHeight * canvasRatio : image.naturalWidth;
  const sourceHeight =
    imageRatio > canvasRatio ? image.naturalHeight : image.naturalWidth / canvasRatio;
  const sourceX = (image.naturalWidth - sourceWidth) / 2;
  const sourceY = (image.naturalHeight - sourceHeight) / 2;

  ctx.drawImage(
    image,
    sourceX,
    sourceY,
    sourceWidth,
    sourceHeight,
    0,
    0,
    width,
    height
  );
}

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  bottomY: number,
  maxWidth: number,
  lineHeight: number,
  maxLines: number
) {
  const words = text.split(" ");
  const lines: string[] = [];
  let line = "";

  for (const word of words) {
    const testLine = line ? `${line} ${word}` : word;
    if (ctx.measureText(testLine).width > maxWidth && line) {
      lines.push(line);
      line = word;
    } else {
      line = testLine;
    }
  }
  if (line) lines.push(line);

  const clipped = lines.slice(0, maxLines);
  const totalHeight = (clipped.length - 1) * lineHeight;
  const firstY = bottomY - totalHeight;

  clipped.forEach((l, i) => {
    ctx.fillText(l, x, firstY + i * lineHeight);
  });
}
