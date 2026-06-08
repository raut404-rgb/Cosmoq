import type { Crop, ResizeOptions } from "../types"

type Props = {
  source: HTMLImageElement
  crop: Crop | null
  resize: ResizeOptions
  onCropChange: (crop: Crop | null) => void
  onResizeChange: (resize: ResizeOptions) => void
}

const aspectRatios: { name: string; ratio: number | null }[] = [
  { name: "Free", ratio: null },
  { name: "1:1", ratio: 1 },
  { name: "4:3", ratio: 4 / 3 },
  { name: "16:9", ratio: 16 / 9 },
  { name: "3:4", ratio: 3 / 4 },
  { name: "9:16", ratio: 9 / 16 },
]

function applyAspect(source: HTMLImageElement, ratio: number | null): Crop {
  const w = source.naturalWidth
  const h = source.naturalHeight
  if (ratio === null) return { x: 0, y: 0, width: w, height: h }
  const target = w / h > ratio ? { w: h * ratio, h } : { w, h: w / ratio }
  return {
    x: Math.round((w - target.w) / 2),
    y: Math.round((h - target.h) / 2),
    width: Math.round(target.w),
    height: Math.round(target.h),
  }
}

export function CropPanel({
  source,
  crop,
  resize,
  onCropChange,
  onResizeChange,
}: Props) {
  const sw = source.naturalWidth
  const sh = source.naturalHeight
  const c = crop ?? { x: 0, y: 0, width: sw, height: sh }

  return (
    <div className="panel">
      <div className="section-title">Aspect ratio</div>
      <div className="preset-row">
        {aspectRatios.map((a) => (
          <button
            key={a.name}
            onClick={() => onCropChange(applyAspect(source, a.ratio))}
          >
            {a.name}
          </button>
        ))}
      </div>

      <div className="section-title">Crop region (px)</div>
      <div className="row">
        <label>X</label>
        <input
          type="number"
          value={c.x}
          min={0}
          max={sw - 1}
          onChange={(e) =>
            onCropChange({ ...c, x: Math.max(0, Number(e.target.value)) })
          }
        />
        <span />
      </div>
      <div className="row">
        <label>Y</label>
        <input
          type="number"
          value={c.y}
          min={0}
          max={sh - 1}
          onChange={(e) =>
            onCropChange({ ...c, y: Math.max(0, Number(e.target.value)) })
          }
        />
        <span />
      </div>
      <div className="row">
        <label>Width</label>
        <input
          type="number"
          value={c.width}
          min={1}
          max={sw}
          onChange={(e) =>
            onCropChange({ ...c, width: Math.max(1, Number(e.target.value)) })
          }
        />
        <span />
      </div>
      <div className="row">
        <label>Height</label>
        <input
          type="number"
          value={c.height}
          min={1}
          max={sh}
          onChange={(e) =>
            onCropChange({ ...c, height: Math.max(1, Number(e.target.value)) })
          }
        />
        <span />
      </div>

      <button onClick={() => onCropChange(null)}>Reset crop</button>

      <div className="section-title">Resize output</div>
      <div className="row">
        <label>Width</label>
        <input
          type="number"
          placeholder="auto"
          value={resize.width ?? ""}
          onChange={(e) =>
            onResizeChange({
              ...resize,
              width: e.target.value ? Number(e.target.value) : null,
            })
          }
        />
        <span className="value">px</span>
      </div>
      <div className="row">
        <label>Height</label>
        <input
          type="number"
          placeholder="auto"
          value={resize.height ?? ""}
          onChange={(e) =>
            onResizeChange({
              ...resize,
              height: e.target.value ? Number(e.target.value) : null,
            })
          }
        />
        <span className="value">px</span>
      </div>
      <label
        style={{
          display: "flex",
          gap: 6,
          alignItems: "center",
          color: "var(--text-secondary)",
        }}
      >
        <input
          type="checkbox"
          checked={resize.keepAspect}
          onChange={(e) =>
            onResizeChange({ ...resize, keepAspect: e.target.checked })
          }
        />
        Keep aspect ratio
      </label>
    </div>
  )
}
