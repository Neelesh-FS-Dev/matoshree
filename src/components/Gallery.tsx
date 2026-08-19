import { memo, useCallback, useMemo, useRef, useState } from 'react'
import type { GalleryCategoryId, GalleryImage } from '../data/property'
import { gallery, galleryCategories } from '../data/property'
import { Lightbox } from './Lightbox'
import { SmartImage } from './ui/SmartImage'
import './Gallery.css'

type Filter = GalleryCategoryId | 'all'

type TileProps = {
  image: GalleryImage
  position: number
  onOpen: (position: number, trigger: HTMLButtonElement) => void
}

const GalleryTile = memo(function GalleryTile({
  image,
  position,
  onOpen,
}: TileProps) {
  return (
    <li className="gallery__item">
      <button
        type="button"
        className="gallery__tile"
        onClick={(event) => onOpen(position, event.currentTarget)}
      >
        <SmartImage
          src={image.src}
          fallbackSrc={image.fallbackSrc}
          alt={image.alt}
          width={image.width}
          height={image.height}
          ratio="auto"
          className="gallery__img"
          sizes="(min-width: 900px) 50vw, 100vw"
          priority={position === 0}
        />
        <span className="gallery__caption">{image.caption}</span>
        <span className="sr-only">Open in full screen</span>
      </button>
    </li>
  )
})

export function Gallery() {
  const [filter, setFilter] = useState<Filter>('all')
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const triggerRef = useRef<HTMLButtonElement | null>(null)

  /* Only offer categories that actually hold photographs. */
  const filters = useMemo(() => {
    const available = galleryCategories.filter((category) =>
      gallery.some((image) => image.category === category.id),
    )
    return [{ id: 'all' as const, label: 'All' }, ...available]
  }, [])

  const images = useMemo(
    () =>
      filter === 'all'
        ? gallery
        : gallery.filter((image) => image.category === filter),
    [filter],
  )

  const openAt = useCallback((position: number, trigger: HTMLButtonElement) => {
    triggerRef.current = trigger
    setOpenIndex(position)
  }, [])

  const close = useCallback(() => {
    setOpenIndex(null)
    triggerRef.current?.focus()
  }, [])

  const navigate = useCallback(
    (step: number) => {
      setOpenIndex((current) => {
        if (current === null) return current
        const count = images.length
        return (current + step + count) % count
      })
    },
    [images.length],
  )

  const selectFilter = useCallback((next: Filter) => {
    setFilter(next)
    setOpenIndex(null)
  }, [])

  return (
    <section className="section gallery" id="gallery">
      <div className="shell">
        <header className="gallery__head reveal">
          <div>
            <p className="eyebrow">The Gallery</p>
            <h2 className="h2">Inside and around the villa</h2>
          </div>
          <p className="lede gallery__intro">
            Photographs of Matoshree and its grounds. Select any image to view
            it full screen.
          </p>
        </header>

        {filters.length > 2 ? (
          <div className="gallery__filters reveal" role="group" aria-label="Filter photographs by category">
            {filters.map((option) => (
              <button
                key={option.id}
                type="button"
                className={`chip${filter === option.id ? ' is-active' : ''}`}
                onClick={() => selectFilter(option.id)}
                aria-pressed={filter === option.id}
              >
                {option.label}
              </button>
            ))}
          </div>
        ) : null}

        <ul className="gallery__grid reveal">
          {images.map((image, position) => (
            <GalleryTile
              key={image.id}
              image={image}
              position={position}
              onOpen={openAt}
            />
          ))}
        </ul>
      </div>

      {openIndex !== null ? (
        <Lightbox
          images={images}
          index={openIndex}
          onClose={close}
          onNavigate={navigate}
        />
      ) : null}
    </section>
  )
}
