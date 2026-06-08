import type { Filters } from "../types"
import { defaultFilters } from "../types"

type Props = {
  filters: Filters
  onChange: (filters: Filters) => void
}

type Slider = {
  key: keyof Filters
  label: string
  min: number
  max: number
  unit?: string
}

const sliders: Slider[] = [
  { key: "brightness", label: "Brightness", min: 0, max: 200, unit: "%" },
  { key: "contrast", label: "Contrast", min: 0, max: 200, unit: "%" },
  { key: "saturation", label: "Saturation", min: 0, max: 200, unit: "%" },
  { key: "blur", label: "Blur", min: 0, max: 20, unit: "px" },
  { key: "grayscale", label: "Grayscale", min: 0, max: 100, unit: "%" },
  { key: "sepia", label: "Sepia", min: 0, max: 100, unit: "%" },
  { key: "hueRotate", label: "Hue", min: 0, max: 360, unit: "°" },
]

const presets: { name: string; values: Partial<Filters> }[] = [
  { name: "None", values: defaultFilters },
  { name: "B&W", values: { grayscale: 100, contrast: 110 } },
  { name: "Vintage", values: { sepia: 60, saturation: 80, contrast: 110 } },
  { name: "Cool", values: { hueRotate: 200, saturation: 120 } },
  { name: "Warm", values: { hueRotate: 30, saturation: 130, brightness: 105 } },
  { name: "Punch", values: { contrast: 130, saturation: 140 } },
]

export function FiltersPanel({ filters, onChange }: Props) {
  return (
    <div className="panel">
      <div className="section-title">Presets</div>
      <div className="preset-row">
        {presets.map((p) => (
          <button
            key={p.name}
            onClick={() => onChange({ ...defaultFilters, ...p.values })}
          >
            {p.name}
          </button>
        ))}
      </div>

      <div className="section-title">Adjustments</div>
      {sliders.map((s) => (
        <div className="row" key={s.key}>
          <label>{s.label}</label>
          <input
            type="range"
            min={s.min}
            max={s.max}
            value={filters[s.key]}
            onChange={(e) =>
              onChange({ ...filters, [s.key]: Number(e.target.value) })
            }
          />
          <span className="value">
            {filters[s.key]}
            {s.unit}
          </span>
        </div>
      ))}

      <button className="reset-btn" onClick={() => onChange(defaultFilters)}>
        Reset
      </button>
    </div>
  )
}
