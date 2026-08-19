import type { TouchEvent } from 'react'
import { useCallback, useEffect, useRef } from 'react'
import type { GalleryImage } from '../data/property'
import { galleryCategories } from '../data/property'
import { Icon } from './ui/Icon'
import { SmartImage } from './ui/SmartImage'
import './Lightbox.css'

type LightboxProps = {
  images: GalleryImage[]
  index: number
  onClose: () => void
  onNavigate: (step: number) => void
}

const SWIPE_THRESHOLD = 48

export function Lightbox({ images, index, onClose, onNavigate }: LightboxProps) {
  const dialogRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const touchStartX = useRef<number | null>(null)

  const image = images[index]
  const hasSiblings = images.length > 1
  const categoryLabel = galleryCategories.find(
    (category) => category.id === image?.category,
  )?.label

  useEffect(() => {
    closeRef.current?.focus()
  }, [])

  /* Escape closes, arrows navigate, Tab stays inside the dialog. */
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
        return
      }
      if (event.key === 'ArrowRight') {
        event.preventDefault()
        onNavigate(1)
        return
      }
      if (event.key === 'ArrowLeft') {
        event.preventDefault()
        onNavigate(-1)
        return
      }
      if (event.key !== 'Tab' || !dialogRef.current) return

      const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
        'button:not([disabled]), a[href]',
      )
      if (focusable.length === 0) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.body.classList.add('is-locked')
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.classList.remove('is-locked')
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [onClose, onNavigate])

  const onTouchStart = useCallback((event: TouchEvent) => {
    touchStartX.current = event.changedTouches[0]?.clientX ?? null
  }, [])

  const onTouchEnd = useCallback(
    (event: TouchEvent) => {
      const start = touchStartX.current
      touchStartX.current = null
      if (start === null || !hasSiblings) return
      const delta = (event.changedTouches[0]?.clientX ?? start) - start
      if (Math.abs(delta) < SWIPE_THRESHOLD) return
      onNavigate(delta < 0 ? 1 : -1)
    },
    [hasSiblings, onNavigate],
  )

  if (!image) return null

  return (
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={`${image.caption} — image ${index + 1} of ${images.length}`}
      ref={dialogRef}
    >
      <div className="lightbox__backdrop" onClick={onClose} aria-hidden="true" />

      <div className="lightbox__bar">
        <span className="lightbox__count">
          {index + 1} / {images.length}
        </span>
        <button
          type="button"
          className="lightbox__icon-btn"
          onClick={onClose}
          ref={closeRef}
        >
          <Icon name="close" size={20} />
          <span className="sr-only">Close gallery</span>
        </button>
      </div>

      <figure
        className="lightbox__figure"
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        <SmartImage
          key={image.id}
          src={image.src}
          fallbackSrc={image.fallbackSrc}
          alt={image.alt}
          width={image.width}
          height={image.height}
          className="lightbox__img"
          sizes="100vw"
          priority
        />
        <figcaption className="lightbox__caption">
          {categoryLabel ? (
            <span className="lightbox__tag">{categoryLabel}</span>
          ) : null}
          <span>{image.caption}</span>
        </figcaption>
      </figure>

      {hasSiblings ? (
        <>
          <button
            type="button"
            className="lightbox__nav lightbox__nav--prev"
            onClick={() => onNavigate(-1)}
          >
            <Icon name="chevronLeft" size={22} />
            <span className="sr-only">Previous image</span>
          </button>
          <button
            type="button"
            className="lightbox__nav lightbox__nav--next"
            onClick={() => onNavigate(1)}
          >
            <Icon name="chevronRight" size={22} />
            <span className="sr-only">Next image</span>
          </button>
        </>
      ) : null}
    </div>
  )
}
