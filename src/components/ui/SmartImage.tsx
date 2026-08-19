import { useCallback, useState } from 'react'
import './SmartImage.css'

type SmartImageProps = {
  src: string
  /** Used automatically if `src` fails to load (remote host down or expired). */
  fallbackSrc?: string
  alt: string
  width: number
  height: number
  /** CSS aspect-ratio for the frame, e.g. '4 / 3'. Defaults to the intrinsic ratio. */
  ratio?: string
  className?: string
  sizes?: string
  /** Above-the-fold images load eagerly; everything else lazy-loads. */
  priority?: boolean
  objectPosition?: string
  /** Art-directed alternatives, e.g. a portrait crop for narrow viewports. */
  sources?: { media: string; srcSet: string }[]
}

/**
 * An <img> in a fixed-ratio frame: lazy by default, fades in once decoded, and
 * quietly falls back to a local copy if the primary source fails.
 */
export function SmartImage({
  src,
  fallbackSrc,
  alt,
  width,
  height,
  ratio,
  className,
  sizes,
  priority = false,
  objectPosition,
  sources,
}: SmartImageProps) {
  const [source, setSource] = useState(src)
  const [isLoaded, setIsLoaded] = useState(false)

  // Reset when the caller swaps the image in place rather than remounting.
  const [renderedFor, setRenderedFor] = useState(src)
  if (renderedFor !== src) {
    setRenderedFor(src)
    setSource(src)
    setIsLoaded(false)
  }

  const handleError = useCallback(() => {
    setSource((current) =>
      fallbackSrc && current !== fallbackSrc ? fallbackSrc : current,
    )
  }, [fallbackSrc])

  const handleLoad = useCallback(() => setIsLoaded(true), [])

  const image = (
    <img
      src={source}
      alt={alt}
      width={width}
      height={height}
      sizes={sizes}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      fetchPriority={priority ? 'high' : 'auto'}
      onLoad={handleLoad}
      onError={handleError}
      style={objectPosition ? { objectPosition } : undefined}
    />
  )

  return (
    <span
      className={`simg${isLoaded ? ' is-loaded' : ''}${className ? ` ${className}` : ''}`}
      style={{ aspectRatio: ratio ?? `${width} / ${height}` }}
    >
      {sources && sources.length > 0 ? (
        <picture>
          {sources.map((entry) => (
            <source key={entry.media} media={entry.media} srcSet={entry.srcSet} />
          ))}
          {image}
        </picture>
      ) : (
        image
      )}
    </span>
  )
}
