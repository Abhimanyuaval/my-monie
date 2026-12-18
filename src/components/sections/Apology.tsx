import { SectionReveal } from '../common/SectionReveal'

export function Apology() {
  return (
    <SectionReveal id="apology" className="apology">
      <div className="apology-visual">
        <img
          src="/today-14/3.jpeg"
          alt="A rose for you"
          className="apology-visual__img"
          loading="lazy"
        />
      </div>

      <div className="apology-copy">
        <span className="section-tag">07 — I&apos;m sorry for my silly behaviour</span>
        <h2 className="section-title">I know I can be a little silly sometimes…</h2>
        <div className="apology-text">
          <p>
            I know there are moments when I don&apos;t express myself properly.
            Sometimes I react when I should understand. Sometimes I act silly when
            I should simply listen.
          </p>
          <p>
            But I never want you to feel disrespected, unappreciated or unwanted.
          </p>
          <p>
            I&apos;m not promising to become perfect overnight. I&apos;m promising to
            keep learning, understanding and putting genuine effort into becoming
            better.
          </p>
          <p className="script apology-text__closing">
            You deserve love that feels peaceful, respectful and real.
          </p>
        </div>
      </div>
    </SectionReveal>
  )
}