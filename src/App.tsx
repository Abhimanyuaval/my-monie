import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { CustomCursor } from './components/common/CustomCursor'
import { FloatingHearts } from './components/common/FloatingHearts'
import { LoadingScreen } from './components/common/LoadingScreen'
import { MusicPlayer } from './components/common/MusicPlayer'
import { StarBackground } from './components/common/StarBackground'
import { Apology } from './components/sections/Apology'
import { FinalSurprise } from './components/sections/FinalSurprise'
import { Hero } from './components/sections/Hero'
import { LoveLetter } from './components/sections/LoveLetter'
import { RoseSection } from './components/sections/RoseSection'
import { Scrapbook } from './components/sections/Scrapbook'
import { StarGallery } from './components/sections/StarGallery'
import { TodayMemories } from './components/sections/TodayMemories'
import { Universe } from './components/sections/Universe'

function App() {
  const [ready, setReady] = useState(false)
  const [entered, setEntered] = useState(false)

  return (
    <>
      <AnimatePresence>
        {!ready && (
          <LoadingScreen key="loading" onComplete={() => setReady(true)} />
        )}
      </AnimatePresence>

      {ready && (
        <motion.div
          className="app"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9 }}
        >
          <StarBackground />
          <FloatingHearts />
          <CustomCursor />

          <main className="app-main">
            <Hero
              entered={entered}
              onEnter={() => setEntered(true)}
            />

            <AnimatePresence>
              {entered && (
                <motion.div
                  key="journey"
                  className="journey"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Universe />
                  <StarGallery />
                  <RoseSection />
                  <LoveLetter />
                  <Scrapbook />
                  <TodayMemories />
                  <Apology />
                  <FinalSurprise />
                </motion.div>
              )}
            </AnimatePresence>
          </main>

          {entered && <MusicPlayer />}
        </motion.div>
      )}
    </>
  )
}

export default App