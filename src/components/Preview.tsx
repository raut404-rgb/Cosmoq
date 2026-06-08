import { useEffect, useRef } from "react"
import type { EditorState } from "../types"
import { renderToCanvas } from "../utils/imageProcessor"

type Props = { state: EditorState }

export function Preview({ state }: Props) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!state.source || !ref.current) return
    const canvas = renderToCanvas({
      source: state.source,
      filters: state.filters,
      crop: state.crop,
      resize: state.resize,
      overlays: state.overlays,
    })
    ref.current.replaceChildren(canvas)
  }, [state])

  if (!state.source) {
    return <div className="preview">No image</div>
  }

  return <div className="preview" ref={ref} />
}
