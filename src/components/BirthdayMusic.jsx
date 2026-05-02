"use client"

import { useEffect, useRef, useState } from "react"
import { motion } from "framer-motion"
import { Volume2, VolumeX } from "lucide-react"

export default function BirthdayMusic() {
  const audioRef = useRef(null)
  const [muted, setMuted] = useState(false)
  const [started, setStarted] = useState(false)

  useEffect(() => {
    const audio = new Audio("/HB.mp3")
    audio.loop = true
    audio.volume = 0.5
    audioRef.current = audio

    const handleFirstInteraction = () => {
      audio.play().catch(() => {})
      setStarted(true)
      document.removeEventListener("click", handleFirstInteraction)
      document.removeEventListener("touchstart", handleFirstInteraction)
    }

    document.addEventListener("click", handleFirstInteraction)
    document.addEventListener("touchstart", handleFirstInteraction)

    return () => {
      document.removeEventListener("click", handleFirstInteraction)
      document.removeEventListener("touchstart", handleFirstInteraction)
      audio.pause()
      audio.src = ""
    }
  }, [])

  const toggleMute = () => {
    const audio = audioRef.current
    if (!audio) return

    if (!started) {
      audio.play().catch(() => {})
      setStarted(true)
      return
    }

    const newMuted = !muted
    setMuted(newMuted)
    audio.muted = newMuted
  }

  return (
    <motion.button
      onClick={toggleMute}
      initial={{ x: -100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 1, delay: 1 }}
      className="fixed bottom-4 left-4 z-50 flex items-center gap-2 bg-white/70 backdrop-blur-sm border border-pink-200 text-pink-400 rounded-full px-3 py-2 text-xs shadow-md hover:bg-white/90 transition-all"
      title={muted ? "Unmute music" : "Mute music"}
    >
      {muted ? <VolumeX size={16} /> : <Volume2 size={16} />}
      <span className="font-light" style={{ fontFamily: "'Shantell Sans', cursive" }}>
        {muted ? "Music off" : "Music on"}
      </span>
    </motion.button>
  )
}
