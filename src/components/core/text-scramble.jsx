import { useState, useEffect } from 'react'

export function TextScramble({ children, className = '', duration = 2000, scrambleSpeed = 50 }) {
  const [displayText, setDisplayText] = useState('')
  const [isAnimating, setIsAnimating] = useState(true)
  const targetText = typeof children === 'string' ? children : children?.toString() || ''

  const chars = '!@#$%^&*()_+-=[]{}|;:,.<>?ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'

  useEffect(() => {
    let animationId
    let startTime = Date.now()
    
    const animate = () => {
      const elapsed = Date.now() - startTime
      const progress = Math.min(elapsed / duration, 1)
      
      if (progress < 1) {
        // Generate scrambled text
        let result = ''
        for (let i = 0; i < targetText.length; i++) {
          if (i < targetText.length * progress) {
            result += targetText[i]
          } else if (targetText[i] === ' ') {
            result += ' '
          } else {
            result += chars[Math.floor(Math.random() * chars.length)]
          }
        }
        setDisplayText(result)
        animationId = requestAnimationFrame(animate)
      } else {
        setDisplayText(targetText)
        setIsAnimating(false)
      }
    }

    setIsAnimating(true)
    animate()

    return () => {
      if (animationId) {
        cancelAnimationFrame(animationId)
      }
    }
  }, [targetText, duration])

  return (
    <span className={className}>
      {displayText}
      {isAnimating && <span className="animate-pulse">|</span>}
    </span>
  )
}