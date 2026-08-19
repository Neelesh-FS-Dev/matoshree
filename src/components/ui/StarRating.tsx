import type { CSSProperties } from 'react'
import { Icon } from './Icon'
import './StarRating.css'

type StarRatingProps = {
  rating: number
  size?: number
  className?: string
  /** Set on the one instance that should announce the score to screen readers. */
  label?: string
}

const STARS = [0, 1, 2, 3, 4]

/** Five stars with a clipped overlay, so 4.3 reads as 4.3 rather than 4 or 5. */
export function StarRating({ rating, size = 16, className, label }: StarRatingProps) {
  const percent = `${Math.max(0, Math.min(rating / 5, 1)) * 100}%`

  return (
    <span
      className={`stars${className ? ` ${className}` : ''}`}
      style={{ '--fill': percent } as CSSProperties}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      <span className="stars__row">
        {STARS.map((i) => (
          <Icon key={i} name="star" size={size} />
        ))}
      </span>
      <span className="stars__row stars__row--fill">
        {STARS.map((i) => (
          <Icon key={i} name="star" size={size} />
        ))}
      </span>
    </span>
  )
}
