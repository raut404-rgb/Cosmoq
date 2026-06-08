import type { Crop, Filters, Overlay, ResizeOptions } from "../types"

export function filtersToCss(f: Filters): string {
  return [
    `brightness(${f.brightness}%)`,
    `contrast(${f.contrast}%)`,
    `saturate(${f.saturation}%)`,
    `blur(${f.blur}px)`,
    `grayscale(${f.grayscale}%)`,
    `sepia(${f.sepia}%)`,
    `hue-rotate(${f.hueRotate}deg)`,
  ].join(" ")
}

export async function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image()
    img.crossOrigin = "anonymous"
    img.onload = () => resolve(img)
    img.onerror = reject
    img.src = src
  })
}

function drawOverlay(ctx: CanvasRenderingContext2D, o: Overlay) {
  ctx.save()
  if (o.kind === "text") {
    const style = `${o.italic ? "italic " : ""}${o.bold ? "700 " : "400 "}${o.fontSize}px ${o.fontFamily}`
    ctx.font = style
    ctx.fillStyle = o.color
    ctx.textBaseline = "top"
    o.text.split("\n").forEach((line, i) => {
      ctx.fillText(line, o.x, o.y + i * o.fontSize * 1.2)
    })
  } else {
    ctx.strokeStyle = o.color
    ctx.fillStyle = o.color
    ctx.lineWidth = o.strokeWidth
    if (o.shape === "rect") {
      if (o.filled) ctx.fillRect(o.x, o.y, o.width, o.height)
      else ctx.strokeRect(o.x, o.y, o.width, o.height)
    } else if (o.shape === "ellipse") {
      ctx.beginPath()
      ctx.ellipse(
        o.x + o.width / 2,
        o.y + o.height / 2,
        Math.abs(o.width / 2),
        Math.abs(o.height / 2),
        0,
        0,
        Math.PI * 2,
      )
      if (o.filled) ctx.fill()
      else ctx.stroke()
    } else if (o.shape === "line") {
      ctx.beginPath()
      ctx.moveTo(o.x, o.y)
      ctx.lineTo(o.x + o.width, o.y + o.height)
      ctx.stroke()
    }
  }
  ctx.restore()
}

export type RenderInput = {
  source: HTMLImageElement
  filters: Filters
  crop: Crop | null
  resize: ResizeOptions
  overlays: Overlay[]
}

export function renderToCanvas(input: RenderInput): HTMLCanvasElement {
  const { source, filters, crop, resize, overlays } = input

  const srcW = source.naturalWidth
  const srcH = source.naturalHeight

  const c: Crop = crop ?? { x: 0, y: 0, width: srcW, height: srcH }

  let outW = c.width
  let outH = c.height
  if (resize.width || resize.height) {
    if (resize.keepAspect) {
      if (resize.width && !resize.height) {
        outW = resize.width
        outH = Math.round((resize.width / c.width) * c.height)
      } else if (resize.height && !resize.width) {
        outH = resize.height
        outW = Math.round((resize.height / c.height) * c.width)
      } else if (resize.width && resize.height) {
        const ratio = Math.min(resize.width / c.width, resize.height / c.height)
        outW = Math.round(c.width * ratio)
        outH = Math.round(c.height * ratio)
      }
    } else {
      outW = resize.width ?? c.width
      outH = resize.height ?? c.height
    }
  }

  const canvas = document.createElement("canvas")
  canvas.width = Math.max(1, outW)
  canvas.height = Math.max(1, outH)
  const ctx = canvas.getContext("2d")!

  ctx.filter = filtersToCss(filters)
  ctx.drawImage(source, c.x, c.y, c.width, c.height, 0, 0, outW, outH)
  ctx.filter = "none"

  for (const o of overlays) drawOverlay(ctx, o)

  return canvas
}

export async function canvasToBlob(
  canvas: HTMLCanvasElement,
  type = "image/png",
  quality?: number,
): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (b) => (b ? resolve(b) : reject(new Error("toBlob returned null"))),
      type,
      quality,
    )
  })
}

export async function canvasToDataUrl(
  canvas: HTMLCanvasElement,
  type = "image/png",
  quality?: number,
): Promise<string> {
  return canvas.toDataURL(type, quality)
}
