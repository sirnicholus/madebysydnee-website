export function Arrow({ direction = 'diagonal' }) {
  return <svg className="arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
    {direction === 'diagonal' ? <path d="M5 19 19 5M6 5h13v13" /> : <path d="M3 12h17m-7-7 7 7-7 7" />}
  </svg>
}

export function Spark() {
  return <svg viewBox="0 0 28 28" className="spark" aria-hidden="true" fill="currentColor">
    <path d="m14 0 1.8 9.5 8.1-5.4-5.4 8.1L28 14l-9.5 1.8 5.4 8.1-8.1-5.4L14 28l-1.8-9.5-8.1 5.4 5.4-8.1L0 14l9.5-1.8-5.4-8.1 8.1 5.4Z"/>
  </svg>
}

// A loose, pen-drawn marginal mark, kept separate from the live headline.
export function CrownMark() {
  return <svg className="crown-mark" viewBox="0 0 110 86" fill="none" aria-hidden="true">
    <g stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
      <path d="m15 34 12 35 62-4 9-44-30 27L55 7 40 48 13 27l14 38" />
      <path d="M28 75q32-6 59-5M33 80l45-5M7 13l6 7m18-15 3 10m53-12-5 10"/>
    </g>
  </svg>
}
