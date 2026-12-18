import { motion } from 'framer-motion'
import { useState } from 'react'
import { GALLERY_PHOTOS } from '../../data/content'
import { AsteriskCanvas } from '../gallery/AsteriskCanvas'
import { SectionReveal } from '../common/SectionReveal'

export function StarGallery() {
  const [index, setIndex] = useState(0)
  const [showStars, setShowStars] = useState(true)
  const [zoom, setZoom] = useState(1)

  const photo = GALLERY_PHOTOS[index]

  return (
    <SectionReveal id="gallery" className="star-gallery">
      <div className="section-header">
        <span className="section-tag">03 — Her photograph, made of stars</span>
        <h2 className="section-title">
          Every little detail of you is my favourite.
        </h2>
        <p className="section-subtitle">
          If I could turn every beautiful thing about you into a star, I&apos;d
          still run out of stars.
        </p>
      </div>

      <div className="gallery-stage">
        <motion.div
          key={photo.src}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9 }}
        >
          <AsteriskCanvas src={photo.src} showStars={showStars} zoom={zoom} />
        </motion.div>

        <div className="gallery-controls">
          <button
            type="button"
            className="btn-ghost"
            onClick={() => setShowStars((s) => !s)}
          >
            {showStars ? 'See original' : 'See as stars'}
          </button>
          <div className="gallery-zoom">
            <label htmlFor="zoom-range">Zoom</label>
            <input
              id="zoom-range"
              type="range"
              min={0.85}
              max={1.25}
              step={0.05}
              value={zoom}
              onChange={(e) => setZoom(Number(e.target.value))}
            />
          </div>
        </div>

        <div className="gallery-thumbs">
          {GALLERY_PHOTOS.map((p, i) => (
            <button
              key={p.src}
              type="button"
              className={`gallery-thumb ${i === index ? 'is-active' : ''}`}
              onClick={() => setIndex(i)}
            >
              <img src={p.src} alt="" loading="lazy" />
            </button>
          ))}
        </div>
      </div>
    </SectionReveal>
  )
}