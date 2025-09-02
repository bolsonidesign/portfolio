export function Spotlight({ className = '', size = 96 }) {
  return (
    <div
      className={`pointer-events-none absolute -inset-px rounded-xl bg-gradient-to-r opacity-0 transition-opacity duration-500 group-hover:opacity-100 ${className}`}
      style={{
        background: `radial-gradient(${size}px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), currentColor, transparent 60%)`,
      }}
    />
  )
}