import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Zap } from 'lucide-react'

// Konami Code sequence
const KONAMI = [
  'ArrowUp', 'ArrowUp',
  'ArrowDown', 'ArrowDown',
  'ArrowLeft', 'ArrowRight',
  'ArrowLeft', 'ArrowRight',
  'b', 'a',
]

const jokes = [
  "Why did the recruiter cross the road? To get to the other pipeline.",
  "Our AI scored 847 résumés before this page finished loading.",
  "\"We'll let you know\" is no longer in our vocabulary.",
  "Our bias detection model once flagged its own training data. We called it self-aware. Our lawyer called it a bug.",
  "ATS black holes are a myth. We just hired the guy who built the last one.",
]

export default function EasterEgg() {
  const keysRef = useRef<string[]>([])
  const [show, setShow] = useState(false)
  const [joke, setJoke] = useState('')

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      keysRef.current = [...keysRef.current, e.key].slice(-KONAMI.length)
      if (keysRef.current.join(',') === KONAMI.join(',')) {
        const randomJoke = jokes[Math.floor(Math.random() * jokes.length)]
        setJoke(randomJoke)
        setShow(true)
      }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [])

  return (
    <AnimatePresence>
      {show && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShow(false)}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-[100]"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.7, rotate: -6 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            exit={{ opacity: 0, scale: 0.8, rotate: 6 }}
            transition={{ type: 'spring', damping: 18, stiffness: 260 }}
            className="fixed inset-0 z-[101] flex items-center justify-center p-4"
          >
            <div className="relative max-w-sm w-full bg-gray-900 border border-brand-700/60 rounded-2xl p-8 shadow-2xl shadow-brand-950/60 text-center">
              <button
                onClick={() => setShow(false)}
                className="absolute top-3 right-3 p-1.5 rounded-lg text-gray-500 hover:text-white hover:bg-gray-800 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Icon */}
              <div className="w-16 h-16 rounded-2xl bg-brand-600 flex items-center justify-center mx-auto mb-5 animate-glow">
                <Zap className="w-8 h-8 text-white" fill="white" />
              </div>

              <p className="text-[10px] font-bold text-brand-400 uppercase tracking-widest mb-2">
                🎮 Konami Code Unlocked
              </p>
              <h3 className="text-xl font-bold text-white mb-3">Easter Egg Found!</h3>
              <p className="text-gray-300 text-sm leading-relaxed mb-6">"{joke}"</p>

              <p className="text-xs text-gray-600">
                ↑↑↓↓←→←→BA — the oldest cheat code in the book.<br />
                We hid this because good engineers look for things that aren't obvious.
              </p>

              <button
                onClick={() => setShow(false)}
                className="mt-5 btn-primary w-full justify-center"
              >
                Nice catch 👀
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
