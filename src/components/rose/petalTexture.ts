export function createPetalTexture(text: string): HTMLCanvasElement {
  const canvas = document.createElement('canvas')
  canvas.width = 512
  canvas.height = 512
  const ctx = canvas.getContext('2d')
  if (!ctx) return canvas

  const grd = ctx.createLinearGradient(0, 0, 512, 512)
  grd.addColorStop(0, '#8f1538')
  grd.addColorStop(0.5, '#d94b75')
  grd.addColorStop(1, '#5c0f24')
  ctx.fillStyle = grd
  ctx.fillRect(0, 0, 512, 512)

  ctx.save()
  ctx.translate(256, 280)
  ctx.rotate(-0.35)
  ctx.font = 'italic 42px "Dancing Script", cursive'
  ctx.fillStyle = 'rgba(255, 244, 248, 0.92)'
  ctx.textAlign = 'center'
  ctx.shadowColor = 'rgba(0,0,0,0.35)'
  ctx.shadowBlur = 8
  const lines = text.split(' ')
  lines.forEach((line, i) => {
    ctx.fillText(line, 0, i * 48 - 24)
  })
  ctx.restore()

  return canvas
}