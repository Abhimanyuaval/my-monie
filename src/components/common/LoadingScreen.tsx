import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { PRELOAD_URLS } from '../../data/content'

type Props = {
  onComplete: () => void
}

function preloadImage(url: string): Promise<void> {
  return new Promise((resolve) => {
    const img = new Image()
    img.onload = () => resolve()
    img.onerror = () => resolve()
    img.src = url
  })
}

export function LoadingScreen({ onComplete }: Props) {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    let cancelled = false
    const urls = PRELOAD_URLS
    let loaded = 0

    const bump = () => {
      loaded += 1
      if (!cancelled) setProgress(Math.round((loaded / urls.length) * 100))
    }

    void (async () => {
      await Promise.all(
        urls.map(async (url) => {
          if (url.endsWith('.mp3')) {
            try {
              await fetch(url, { method: 'HEAD' })
            } catch {
              /* ignore */
            }
            bump()
            return
          }
          await preloadImage(url)
          bump()
        }),
      )
      if (!cancelled) {
        setProgress(100)
        setTimeout(onComplete, 600)
      }
    })()

    return () => {
      cancelled = true
    }
  }, [onComplete])

  return (
    <motion.div
      className="loading-screen"
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
    >
      <div className="loading-screen__inner">
        <p className="script loading-screen__label">For Monie</p>
        <h1 className="loading-screen__title">Preparing your universe</h1>
        <div className="loading-bar">
          <motion.div
            className="loading-bar__fill"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ ease: 'easeOut' }}
          />
        </div>
        <p className="loading-screen__hint">{progress}%</p>
      </div>
    </motion.div>
  )
}