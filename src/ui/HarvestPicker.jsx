import { createPortal } from 'react-dom'

const choices = [
  ['rice', 'Rice', <>
    <path d="M10 22Q10 10 6 3M10 22Q8 14 2 12M10 22Q13 15 18 14M10 19Q10 1 17 6Q21 8 22 13"/>
    <path d="M12 8l.4-3M15 6l2-3M18 7h3M14 10l2 2M18 10l1 3"/>
  </>],
  ['bot', 'Bot', <>
    <rect x="4" y="7" width="16" height="13" rx="5"/>
    <path d="M12 7V3M10.5 3h3M2 12v3m20-3v3M9 12v1m6-1v1M10 16q2 2 4 0"/>
  </>],
  ['farmer', 'Farmer', <>
    <path d="M1 11L12 3l11 8Q12 9 1 11ZM12 3l-4 7m4-7 4 7M7 11c0 9 10 9 10 0M4 21q8-7 16 0"/>
  </>],
]

// Keep the controls out of the decorative heading and the aria-hidden HUD.
export default function HarvestPicker({ mode, onChange, away }) {
  return createPortal(
    <div className="harvest-picker" role="group" aria-label="Choose an animation"
      inert={away} onKeyDown={event => { if (event.key === 'Escape') onChange(null) }}>
      {choices.map(([id, label, icon]) => (
        <button key={id} type="button" aria-label={label} aria-pressed={mode === id}
          title={mode === id ? 'Resume automatic loop' : label}
          onClick={() => onChange(mode === id ? null : id)}>
          <svg viewBox="0 0 24 24" aria-hidden="true" stroke="currentColor" strokeWidth="1.55"
            strokeLinecap="round" strokeLinejoin="round" fill="none">{icon}</svg>
          <span>{label}</span>
        </button>
      ))}
    </div>,
    document.body
  )
}
