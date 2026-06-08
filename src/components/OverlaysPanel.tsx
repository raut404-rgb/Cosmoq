import type { Overlay, ShapeKind, ShapeOverlay, TextOverlay } from "../types"

type Props = {
  overlays: Overlay[]
  onChange: (overlays: Overlay[]) => void
}

function uid() {
  return Math.random().toString(36).slice(2, 9)
}

function newText(): TextOverlay {
  return {
    id: uid(),
    kind: "text",
    text: "Hello",
    x: 20,
    y: 20,
    fontSize: 48,
    color: "#ffffff",
    fontFamily: "Inter, sans-serif",
    bold: true,
    italic: false,
  }
}

function newShape(shape: ShapeKind): ShapeOverlay {
  return {
    id: uid(),
    kind: "shape",
    shape,
    x: 20,
    y: 20,
    width: 120,
    height: 80,
    color: "#0099ff",
    filled: shape !== "line",
    strokeWidth: 4,
  }
}

export function OverlaysPanel({ overlays, onChange }: Props) {
  const update = (id: string, patch: Partial<Overlay>) => {
    onChange(
      overlays.map((o) => (o.id === id ? ({ ...o, ...patch } as Overlay) : o)),
    )
  }

  const remove = (id: string) => {
    onChange(overlays.filter((o) => o.id !== id))
  }

  return (
    <div className="panel">
      <div className="section-title">Add overlay</div>
      <div className="preset-row">
        <button onClick={() => onChange([...overlays, newText()])}>
          + Text
        </button>
        <button onClick={() => onChange([...overlays, newShape("rect")])}>
          + Rect
        </button>
        <button onClick={() => onChange([...overlays, newShape("ellipse")])}>
          + Ellipse
        </button>
      </div>
      <button onClick={() => onChange([...overlays, newShape("line")])}>
        + Line
      </button>

      {overlays.length === 0 ? (
        <div style={{ color: "var(--text-secondary)", marginTop: 8 }}>
          No overlays yet
        </div>
      ) : null}

      {overlays.map((o) => (
        <div className="overlay-item" key={o.id}>
          <header>
            <span>
              {o.kind === "text" ? "Text" : `Shape · ${o.shape}`}
            </span>
            <button className="delete" onClick={() => remove(o.id)}>
              ✕
            </button>
          </header>

          {o.kind === "text" ? (
            <>
              <input
                type="text"
                value={o.text}
                onChange={(e) => update(o.id, { text: e.target.value })}
              />
              <div className="row">
                <label>Size</label>
                <input
                  type="range"
                  min={8}
                  max={200}
                  value={o.fontSize}
                  onChange={(e) =>
                    update(o.id, { fontSize: Number(e.target.value) })
                  }
                />
                <span className="value">{o.fontSize}</span>
              </div>
              <div className="row">
                <label>Color</label>
                <input
                  type="color"
                  value={o.color}
                  onChange={(e) => update(o.id, { color: e.target.value })}
                />
                <span />
              </div>
              <div style={{ display: "flex", gap: 6 }}>
                <button
                  onClick={() => update(o.id, { bold: !o.bold })}
                  style={{ fontWeight: o.bold ? 700 : 400 }}
                >
                  B
                </button>
                <button
                  onClick={() => update(o.id, { italic: !o.italic })}
                  style={{ fontStyle: o.italic ? "italic" : "normal" }}
                >
                  I
                </button>
              </div>
            </>
          ) : (
            <>
              <div className="row">
                <label>Color</label>
                <input
                  type="color"
                  value={o.color}
                  onChange={(e) => update(o.id, { color: e.target.value })}
                />
                <span />
              </div>
              {o.shape !== "line" && (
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
                    checked={o.filled}
                    onChange={(e) => update(o.id, { filled: e.target.checked })}
                  />
                  Filled
                </label>
              )}
              <div className="row">
                <label>Stroke</label>
                <input
                  type="range"
                  min={1}
                  max={40}
                  value={o.strokeWidth}
                  onChange={(e) =>
                    update(o.id, { strokeWidth: Number(e.target.value) })
                  }
                />
                <span className="value">{o.strokeWidth}</span>
              </div>
            </>
          )}

          <div className="row">
            <label>X / Y</label>
            <div style={{ display: "flex", gap: 4 }}>
              <input
                type="number"
                value={o.x}
                onChange={(e) => update(o.id, { x: Number(e.target.value) })}
              />
              <input
                type="number"
                value={o.y}
                onChange={(e) => update(o.id, { y: Number(e.target.value) })}
              />
            </div>
            <span />
          </div>
          {o.kind === "shape" && (
            <div className="row">
              <label>W / H</label>
              <div style={{ display: "flex", gap: 4 }}>
                <input
                  type="number"
                  value={o.width}
                  onChange={(e) =>
                    update(o.id, { width: Number(e.target.value) })
                  }
                />
                <input
                  type="number"
                  value={o.height}
                  onChange={(e) =>
                    update(o.id, { height: Number(e.target.value) })
                  }
                />
              </div>
              <span />
            </div>
          )}
        </div>
      ))}
    </div>
  )
}
