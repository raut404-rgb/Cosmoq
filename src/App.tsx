import { useEffect, useState } from "react"
import { framer, type ImageAsset } from "framer-plugin"
import type { EditorState, Filters, Overlay, Crop, ResizeOptions } from "./types"
import { defaultFilters } from "./types"
import {
  canvasToBlob,
  loadImage,
  renderToCanvas,
} from "./utils/imageProcessor"
import { Preview } from "./components/Preview"
import { FiltersPanel } from "./components/FiltersPanel"
import { CropPanel } from "./components/CropPanel"
import { OverlaysPanel } from "./components/OverlaysPanel"

type Tab = "filters" | "crop" | "overlays"

const initialState: EditorState = {
  source: null,
  filters: defaultFilters,
  crop: null,
  resize: { width: null, height: null, keepAspect: true },
  overlays: [],
}

export function App() {
  const [state, setState] = useState<EditorState>(initialState)
  const [tab, setTab] = useState<Tab>("filters")
  const [busy, setBusy] = useState(false)
  const [selectedAsset, setSelectedAsset] = useState<ImageAsset | null>(null)

  useEffect(() => {
    return framer.subscribeToSelection(async (selection) => {
      const node = selection[0]
      if (!node) {
        setSelectedAsset(null)
        return
      }
      const image = await (node as { getImage?: () => Promise<ImageAsset | null> })
        .getImage?.()
      if (image) {
        setSelectedAsset(image)
        const url = await image.getUrl()
        const img = await loadImage(url)
        setState({ ...initialState, source: img })
      }
    })
  }, [])

  const importFromFile = async () => {
    const input = document.createElement("input")
    input.type = "file"
    input.accept = "image/*"
    input.onchange = async () => {
      const file = input.files?.[0]
      if (!file) return
      const url = URL.createObjectURL(file)
      const img = await loadImage(url)
      setState({ ...initialState, source: img })
      setSelectedAsset(null)
    }
    input.click()
  }

  const exportImage = async (
    mode: "replace" | "add",
  ): Promise<void> => {
    if (!state.source) return
    setBusy(true)
    try {
      const canvas = renderToCanvas({
        source: state.source,
        filters: state.filters,
        crop: state.crop,
        resize: state.resize,
        overlays: state.overlays,
      })
      const blob = await canvasToBlob(canvas, "image/png")
      const bytes = new Uint8Array(await blob.arrayBuffer())

      if (mode === "replace" && selectedAsset) {
        await framer.setImage({
          image: { type: "bytes", bytes, mimeType: "image/png" },
        })
        framer.notify("Image replaced", { variant: "success" })
      } else {
        await framer.addImage({
          image: { type: "bytes", bytes, mimeType: "image/png" },
          name: "Edited image",
        })
        framer.notify("Image added", { variant: "success" })
      }
    } catch (err) {
      framer.notify(
        err instanceof Error ? err.message : "Export failed",
        { variant: "error" },
      )
    } finally {
      setBusy(false)
    }
  }

  if (!state.source) {
    return (
      <div className="app">
        <div className="empty">
          <div>
            <div>Select an image on the canvas or open one from disk.</div>
            <button className="primary" onClick={importFromFile}>
              Open image…
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="app">
      <Preview state={state} />

      <div className="tabs">
        <button
          className={`tab ${tab === "filters" ? "active" : ""}`}
          onClick={() => setTab("filters")}
        >
          Filters
        </button>
        <button
          className={`tab ${tab === "crop" ? "active" : ""}`}
          onClick={() => setTab("crop")}
        >
          Crop
        </button>
        <button
          className={`tab ${tab === "overlays" ? "active" : ""}`}
          onClick={() => setTab("overlays")}
        >
          Overlays
        </button>
      </div>

      {tab === "filters" && (
        <FiltersPanel
          filters={state.filters}
          onChange={(filters: Filters) => setState({ ...state, filters })}
        />
      )}
      {tab === "crop" && (
        <CropPanel
          source={state.source}
          crop={state.crop}
          resize={state.resize}
          onCropChange={(crop: Crop | null) => setState({ ...state, crop })}
          onResizeChange={(resize: ResizeOptions) =>
            setState({ ...state, resize })
          }
        />
      )}
      {tab === "overlays" && (
        <OverlaysPanel
          overlays={state.overlays}
          onChange={(overlays: Overlay[]) => setState({ ...state, overlays })}
        />
      )}

      <div className="footer">
        <button onClick={importFromFile} disabled={busy}>
          Open…
        </button>
        <button
          onClick={() => exportImage("replace")}
          disabled={busy || !selectedAsset}
          title={
            selectedAsset
              ? "Replace the selected image on the canvas"
              : "Select an image on the canvas to enable"
          }
        >
          Replace
        </button>
        <button
          className="primary"
          onClick={() => exportImage("add")}
          disabled={busy}
        >
          Add to canvas
        </button>
      </div>
    </div>
  )
}
