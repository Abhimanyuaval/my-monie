import { SparkleRevealCanvas } from '../gallery/SparkleRevealCanvas'
import { SectionReveal } from '../common/SectionReveal'

const ROSE_SRC = '/rose.png'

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
      </div>

      <SparkleRevealCanvas
        src={ROSE_SRC}
        overlayLines={['I LOVE YOU MONIE']}
        hint="Tap to bloom your rose ♥"
      />

      <p className="section-footnote">
        Watch the sparkles gather — then read what every petal would say.
      </p>
    </SectionReveal>
  )
}