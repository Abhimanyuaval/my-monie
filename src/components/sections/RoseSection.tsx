import { lazy, Suspense } from 'react'
import { SectionReveal } from '../common/SectionReveal'

const RoseScene = lazy(() =>
  import('../rose/RoseScene').then((m) => ({ default: m.RoseScene })),
)

export function RoseSection() {
  return (
    <SectionReveal id="rose" className="rose-section">
      <div className="section-header">
        <span className="section-tag">04 — The rose that says everything</span>
        <h2 className="section-title">
          If I could give you one flower, it would say everything I cannot
          explain.
        </h2>
        <p className="section-subtitle script">
          And every petal would carry the same three words.
        </p>
        <p className="rose-message">I LOVE YOU MONIE</p>
      </div>

      <Suspense fallback={<div className="rose-fallback">Preparing your rose…</div>}>
        <RoseScene />
      </Suspense>

      <p className="section-footnote">
        Drag gently — the rose turns with you.
      </p>
    </SectionReveal>
  )
}