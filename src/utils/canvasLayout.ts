export type CanvasLayoutOptions = {
  maxWidth?: number
  /** Max height as fraction of visual viewport (0–1) */
  maxHeightRatio?: number
  zoom?: number
}

/** Pixel width available inside a container (padding excluded). */
export function getAvailableWidth(el: HTMLElement): number {
  const style = getComputedStyle(el)
  const padX =
    parseFloat(style.paddingLeft) + parseFloat(style.paddingRight)
  const w = el.clientWidth - padX
  if (w > 0) return w

  const vv = window.visualViewport?.width ?? window.innerWidth
  return Math.max(280, vv - 32)
}

export function getMaxCanvasHeight(ratio = 0.52): number {
  const vh = window.visualViewport?.height ?? window.innerHeight
  return vh * ratio
}

export function computeCanvasSize(
  imgW: number,
  imgH: number,
  availableWidth: number,
  options: CanvasLayoutOptions = {},
): { w: number; h: number } {
  const { maxWidth = 520, maxHeightRatio = 0.52, zoom = 1 } = options
  if (!imgW || !imgH) {
    const fallback = Math.min(availableWidth, maxWidth)
    return { w: fallback, h: fallback }
  }

  const capW = Math.min(availableWidth, maxWidth)
  const maxH = getMaxCanvasHeight(maxHeightRatio)

  let scale = (capW / imgW) * zoom
  let w = imgW * scale
  let h = imgH * scale

  if (h > maxH) {
    scale = (maxH / imgH) * zoom
    w = imgW * scale
    h = imgH * scale
  }

  if (w > capW) {
    scale = (capW / imgW) * zoom
    w = imgW * scale
    h = imgH * scale
  }

  return { w: Math.floor(w), h: Math.floor(h) }
}

export function getParticleSampleStep(): number {
  const narrow = window.matchMedia('(max-width: 480px)').matches
  return narrow ? 5 : 4
}

export function getAsteriskSampleStep(): number {
  const narrow = window.matchMedia('(max-width: 480px)').matches
  return narrow ? 6 : 5
}