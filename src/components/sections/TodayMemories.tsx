import { Play } from 'lucide-react'
import { useState } from 'react'
import { TODAY_PHOTOS, TODAY_VIDEOS } from '../../data/content'
import { SectionReveal } from '../common/SectionReveal'

export function TodayMemories() {
  const [videoSrc, setVideoSrc] = useState<string | null>(null)

  return (
    <SectionReveal id="today" className="today-memories">
      <div className="section-header">
        <span className="section-tag">December 14 — Today</span>
        <h2 className="section-title script">Moments I never want to forget</h2>
      </div>

      <div className="today-photos">
        {TODAY_PHOTOS.map((p) => (
          <figure key={p.src} className="polaroid">
            <img src={p.src} alt={p.alt} loading="lazy" />
          </figure>
        ))}
      </div>

      <div className="today-videos">
        {TODAY_VIDEOS.map((v) => (
          <button
            key={v.src}
            type="button"
            className="video-thumb"
            onClick={() => setVideoSrc(v.src)}
          >
            <Play size={28} aria-hidden />
            <span>Play memory</span>
          </button>
        ))}
      </div>

      {videoSrc && (
        <div
          className="video-modal"
          role="dialog"
          aria-modal="true"
          onClick={() => setVideoSrc(null)}
          onKeyDown={(e) => e.key === 'Escape' && setVideoSrc(null)}
        >
          <video
            src={videoSrc}
            controls
            autoPlay
            playsInline
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </SectionReveal>
  )
}