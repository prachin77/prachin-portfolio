"use client"

import { useEffect, useRef, useState } from "react"

type AudioState = { music: boolean; clicks: boolean }

const STORAGE_KEY = "portfolio-audio"

function createClickSound(context: AudioContext) {
  const oscillator = context.createOscillator()
  const gain = context.createGain()
  oscillator.type = "sine"
  oscillator.frequency.setValueAtTime(520, context.currentTime)
  oscillator.frequency.exponentialRampToValueAtTime(760, context.currentTime + 0.07)
  gain.gain.setValueAtTime(0.0001, context.currentTime)
  gain.gain.exponentialRampToValueAtTime(0.045, context.currentTime + 0.008)
  gain.gain.exponentialRampToValueAtTime(0.0001, context.currentTime + 0.12)
  oscillator.connect(gain).connect(context.destination)
  oscillator.start()
  oscillator.stop(context.currentTime + 0.13)
}

function createAmbientSound(context: AudioContext) {
  const master = context.createGain()
  const filter = context.createBiquadFilter()
  filter.type = "lowpass"
  filter.frequency.value = 1500
  master.gain.value = 0.024
  filter.connect(master).connect(context.destination)

  const bass = context.createOscillator()
  bass.type = "triangle"
  bass.frequency.value = 130.81
  bass.connect(filter)
  bass.start()

  const notes = [261.63, 329.63, 392, 523.25, 659.25, 523.25, 392, 329.63]
  let step = 0
  const playPulse = () => {
    const now = context.currentTime
    const oscillator = context.createOscillator()
    const envelope = context.createGain()
    oscillator.type = "triangle"
    oscillator.frequency.setValueAtTime(notes[step % notes.length], now)
    envelope.gain.setValueAtTime(0.0001, now)
    envelope.gain.exponentialRampToValueAtTime(0.12, now + 0.015)
    envelope.gain.exponentialRampToValueAtTime(0.0001, now + 0.22)
    oscillator.connect(envelope).connect(filter)
    oscillator.start(now)
    oscillator.stop(now + 0.24)
    step += 1
  }

  playPulse()
  const pulseTimer = window.setInterval(playPulse, 240)

  return () => {
    window.clearInterval(pulseTimer)
    bass.stop()
  }
}

export default function AudioControls() {
  const [state, setState] = useState<AudioState>({ music: false, clicks: false })
  const contextRef = useRef<AudioContext | null>(null)
  const stopAmbientRef = useRef<(() => void) | null>(null)

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY)
      if (saved) setState(JSON.parse(saved) as AudioState)
    } catch {
      // Audio remains opt-in if storage is unavailable.
    }
  }, [])

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  }, [state])

  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      if (!state.clicks || !(event.target instanceof Element)) return
      if (!event.target.closest("button, a, [role='button'], input, select, textarea")) return
      const context = contextRef.current ?? new AudioContext()
      contextRef.current = context
      if (context.state === "suspended") void context.resume()
      createClickSound(context)
    }
    document.addEventListener("click", handleClick)
    return () => document.removeEventListener("click", handleClick)
  }, [state.clicks])

  useEffect(() => {
    if (!state.music) {
      stopAmbientRef.current?.()
      stopAmbientRef.current = null
      return
    }
    const context = contextRef.current ?? new AudioContext()
    contextRef.current = context
    if (context.state === "suspended") void context.resume()
    stopAmbientRef.current = createAmbientSound(context)
    return () => {
      stopAmbientRef.current?.()
      stopAmbientRef.current = null
    }
  }, [state.music])

  const toggle = (key: keyof AudioState) => setState((current) => ({ ...current, [key]: !current[key] }))
  const stopAll = () => setState({ music: false, clicks: false })

  return (
    <aside className="audio-controls" aria-label="Audio controls">
      <span className="audio-controls__label">AUDIO</span>
      <button type="button" className={state.music ? "audio-controls__button is-active" : "audio-controls__button"} onClick={() => toggle("music")} aria-pressed={state.music} title="Toggle ambient music">
        MUSIC {state.music ? "ON" : "OFF"}
      </button>
      <button type="button" className={state.clicks ? "audio-controls__button is-active" : "audio-controls__button"} onClick={() => toggle("clicks")} aria-pressed={state.clicks} title="Toggle click sounds">
        CLICKS {state.clicks ? "ON" : "OFF"}
      </button>
      <button type="button" className="audio-controls__button audio-controls__stop" onClick={stopAll} aria-label="Stop all audio">STOP</button>
    </aside>
  )
}
