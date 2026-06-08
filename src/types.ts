export type Filters = {
  brightness: number
  contrast: number
  saturation: number
  blur: number
  grayscale: number
  sepia: number
  hueRotate: number
}

export const defaultFilters: Filters = {
  brightness: 100,
  contrast: 100,
  saturation: 100,
  blur: 0,
  grayscale: 0,
  sepia: 0,
  hueRotate: 0,
}

export type Crop = {
  x: number
  y: number
  width: number
  height: number
}

export type ResizeOptions = {
  width: number | null
  height: number | null
  keepAspect: boolean
}

export type TextOverlay = {
  id: string
  kind: "text"
  text: string
  x: number
  y: number
  fontSize: number
  color: string
  fontFamily: string
  bold: boolean
  italic: boolean
}

export type ShapeKind = "rect" | "ellipse" | "line"

export type ShapeOverlay = {
  id: string
  kind: "shape"
  shape: ShapeKind
  x: number
  y: number
  width: number
  height: number
  color: string
  filled: boolean
  strokeWidth: number
}

export type Overlay = TextOverlay | ShapeOverlay

export type EditorState = {
  source: HTMLImageElement | null
  filters: Filters
  crop: Crop | null
  resize: ResizeOptions
  overlays: Overlay[]
}
