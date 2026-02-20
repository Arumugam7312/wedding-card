'use client'

import { useState } from 'react'

export default function MusicButton() {
  const [playing, setPlaying] = useState(false)

  const toggleMusic = () => {
    const audio = document.getElementById('bg-music') as HTMLAudioElement
    if (!audio) return
    if (playing) {
      audio.pause()
      setPlaying(false)
    } else {
      audio.play().catch(() => {})
      setPlaying(true)
    }
  }

  return (
    <button
      onClick={toggleMusic}
      className={`music-btn ${playing ? 'playing' : ''}`}
      aria-label="Toggle music"
      title={playing ? 'Pause music' : 'Play music'}
    >
      {playing ? '⏸' : '♪'}
    </button>
  )
}
