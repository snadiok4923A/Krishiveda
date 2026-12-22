import { useLayoutEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { animateBot } from './botMotion'
import '../styles/bot.css'

// Keep the same mascot alive when the opening title fades and moves off screen.
export default function BotTitle({ as: Heading = 'h2', active = true, children }) {
  const title = useRef(null)
  const stage = useRef(null)
  useLayoutEffect(() => {
    if (active) return animateBot(stage.current, title.current)
  }, [active, children])

  return (
    <div className="bot-title">
      <Heading ref={title} className={Heading === 'h2' ? 'block__title' : undefined}>{children}</Heading>
      {active && createPortal(
        <div className="bot-stage" ref={stage}>
          <button className="field-bot" type="button" aria-label="Play with the Krishiveda bot">
            <Bot />
            <span className="bot-bubble" aria-hidden="true">Ouch!</span>
            <span className="bot-song" aria-hidden="true"><i>♪</i><i>♫</i><i>♪</i></span>
          </button>
        </div>,
        document.getElementById('root')
      )}
    </div>
  )
}

function Bot() {
  return (
    <svg className="bot-body" viewBox="0 0 120 100" aria-hidden="true" fill="#080c09"
      stroke="#f4f1df" strokeWidth="2.35" strokeLinecap="round" strokeLinejoin="round">
      <g className="bot-aerials">
        <path d="M9 53V32 M111 53V32"/>
        <path stroke="#f3ce83" strokeWidth="7" d="M9 30h.01 M111 30h.01"/>
        <path d="M13 50C-1 50-1 75 13 75Z M107 50C121 50 121 75 107 75Z"/>
      </g>
      <path d="M60 96C27 96 18 85 18 63Q18 37 30 31H90Q102 37 102 63C102 85 93 96 60 96Z"/>
      <path d="M28 32Q30 41 42 41H78Q90 41 92 32" fill="none"/>
      <g stroke="#edc680">
        <path d="M60 13C56-2 30 3 28 23Q26 36 41 36H79Q94 36 92 23C90 3 64-2 60 13Z"/>
        <path d="M60 13V36 M40 22Q48 22 48 36 M50 14Q50 22 60 26Q70 22 70 14 M80 22Q72 22 72 36" fill="none"/>
        <path strokeWidth="6" d="M40 22h.01 M50 14h.01 M70 14h.01 M80 22h.01"/>
      </g>
      <g className="bot-gaze">
        <g className="bot-eyes" fill="#f7f5e8" stroke="none">
          <ellipse cx="40" cy="62" rx="7.1" ry="8.4"/>
          <ellipse cx="80" cy="62" rx="7.1" ry="8.4"/>
          <path stroke="#121812" strokeWidth="4" d="M38 59h.01 M78 59h.01"/>
        </g>
      </g>
      <g className="bot-joy" fill="none">
        <path d="M32 64Q39 50 46 64 M74 64Q81 50 88 64" strokeWidth="4"/>
        <path d="M29 71l5-1 M86 70l5 1" stroke="#f5ab89" strokeWidth="4"/>
      </g>
      <g className="bot-pain" strokeWidth="3.7" fill="none">
        <path d="M34 55l11 7-11 5 M86 55l-11 7 11 5"/>
      </g>
      <path className="bot-smile" d="M52 76Q60 84 68 76" fill="none" strokeWidth="3"/>
      <g className="bot-laugh">
        <path d="M49 73H71Q70 85 60 85Q50 85 49 73Z"/>
        <path d="M55 82Q60 79 65 82" stroke="#edc680"/>
      </g>
      <ellipse className="bot-vowel" cx="60" cy="77" rx="5" ry="6"/>
      <g className="bot-cry">
        <path d="M52 80Q60 68 68 80" fill="none" strokeWidth="3"/>
        <g fill="#abdfeb" stroke="none">
          <path d="M34 68q-11 12-3 13q7 0 3-13Z"/>
          <path d="M86 68q11 12 3 13q-7 0-3-13Z"/>
        </g>
      </g>
      <g className="bot-delight" fill="#f3cd86" stroke="none">
        <path d="M101 13C92 6 89 1 93-2Q97-5 101 0Q105-5 109-2C113 1 110 6 101 13Z"/>
        <path d="M21 3L23 10L29 12L23 14L21 21L19 14L13 12L19 10Z"/>
      </g>
    </svg>
  )
}
