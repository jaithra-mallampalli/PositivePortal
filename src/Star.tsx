const petals = [0, 72, 144, 216, 288]

function Shape() {
  return (
    <>
      {petals.map((angle) => (
        <ellipse key={angle} cx="100" cy="56" rx="29" ry="42" transform={`rotate(${angle} 100 100)`} />
      ))}
      <circle cx="100" cy="100" r="34" />
    </>
  )
}

/** The puffy five-petal star from the logo. */
export function Star({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 216 216" aria-hidden="true">
      <g fill="var(--pink)" stroke="var(--pink)" strokeWidth="8">
        <g transform="translate(10 8)"><Shape /></g>
        <Shape />
      </g>
      <g fill="var(--yellow)"><Shape /></g>
      <g fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round">
        <path d="M82 58q1-22 13-32" />
        <path d="M35 76q9-9 23-6" />
        <path d="M154 70q12 1 17 11" />
      </g>
    </svg>
  )
}
