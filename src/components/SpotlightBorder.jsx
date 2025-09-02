import { Spotlight } from './core/spotlight'

export function SpotlightBorder({ children, className = "" }) {
  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    e.currentTarget.style.setProperty('--mouse-x', `${x}px`)
    e.currentTarget.style.setProperty('--mouse-y', `${y}px`)
  }

  return (
    <div 
      className={`group relative overflow-hidden rounded-lg bg-zinc-600/30 p-[1px] ${className}`}
      onMouseMove={handleMouseMove}
    >
      <Spotlight
        className='from-blue-600 via-blue-500 to-blue-400 blur-3xl'
        size={124}
      />
      <div className='relative h-full w-full rounded-lg bg-zinc-800 p-6'>
        {children}
      </div>
    </div>
  )
}