import { Music2, Pause, Play } from 'lucide-react'
import { useCallback, useRef, useState } from 'react'
import { MUSIC_TRACK } from '../../data/content'

export function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null)
  const [playing, setPlaying] = useState(false)

  const toggle = useCallback(() => {
    const audio = audioRef.current
    if (!audio) return
    if (playing) {
      audio.pause()
      setPlaying(false)
    } else {
      void audio.play().then(() => setPlaying(true)).catch(() => {})
    }
  }, [playing])

  return (
    <div className="music-player">
      <audio ref={audioRef} src={MUSIC_TRACK.src} loop preload="metadata" />
      <button
        type="button"
        className="music-toggle"
        onClick={toggle}
        aria-label={playing ? 'Pause music' : 'Play music'}
      >
        {playing ? <Pause size={18} /> : <Play size={18} />}
        <span className="music-toggle__text">
          <Music2 size={14} aria-hidden />
          {playing ? 'Pause' : `Play — ${MUSIC_TRACK.artist}`}
        </span>
      </button>
    </div>
  )
}