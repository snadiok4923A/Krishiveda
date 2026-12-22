// A tiny two-oscillator voice. Only a direct tap can unlock sound.
const phrases = {
  sing: [[523, .24], [659, .17], [784, .3], [659, .19], [880, .36], [784, .38]],
  laugh: [[690, .13], [750, .15], [670, .14]],
  ouch: [[945, .23], [490, .1]],
}

export function botVoice() {
  let context
  let volume
  let sounding = []

  function unlock() {
    if (!window.AudioContext) return
    if (!context) {
      // Some browser profiles expose Web Audio but disallow creating a context.
      try { context = new AudioContext() } catch { return }
      volume = context.createGain()
      volume.gain.value = 0.043
      volume.connect(context.destination)
    }
    if (context.state === 'suspended') context.resume().catch(() => {})
  }

  function stop() {
    for (const tone of sounding) tone.stop()
    sounding = []
  }

  function play(phrase) {
    if (!context) return
    stop()
    let at = context.currentTime + 0.01
    for (const [pitch, length] of phrases[phrase]) {
      const end = at + length
      const envelope = context.createGain()
      envelope.connect(volume)
      envelope.gain.setValueAtTime(0, at)
      envelope.gain.linearRampToValueAtTime(1, at + .018)
      envelope.gain.exponentialRampToValueAtTime(.001, end)
      for (const harmonic of [1, 2]) {
        const tone = context.createOscillator()
        const gain = context.createGain()
        gain.gain.value = harmonic === 1 ? 1 : .16
        const hz = pitch * harmonic
        tone.frequency.setValueAtTime(hz * .89, at)
        tone.frequency.exponentialRampToValueAtTime(hz, at + .025)
        tone.frequency.exponentialRampToValueAtTime(hz * (phrase === 'sing' ? 1.02 : .55), end)
        tone.connect(gain).connect(envelope)
        tone.start(at)
        tone.stop(end)
        sounding.push(tone)
      }
      at = end + .025
    }
  }
  return { unlock, play, stop, dispose() { context?.close() } }
}
