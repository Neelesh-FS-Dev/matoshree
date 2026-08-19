import { heroFocus, heroImage, heroSources, property } from '../data/property'
import { Icon } from './ui/Icon'
import { SmartImage } from './ui/SmartImage'
import { StarRating } from './ui/StarRating'
import './Hero.css'

export function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero__media">
        <SmartImage
          src={heroImage.src}
          fallbackSrc={heroImage.fallbackSrc}
          alt={heroImage.alt}
          width={heroImage.width}
          height={heroImage.height}
          ratio="auto"
          className="hero__img"
          sizes="100vw"
          objectPosition={heroFocus}
          sources={heroSources}
          priority
        />
        <div className="hero__scrim" aria-hidden="true" />
      </div>

      <div className="hero__content shell">
        <p className="hero__place">
          <Icon name="pin" size={15} />
          {property.region}
        </p>

        <h1 className="hero__title">
          <span className="hero__script" aria-hidden="true">
            {property.nameDevanagari}
          </span>
          <span className="display">{property.name}</span>
        </h1>

        <p className="hero__tagline">{property.tagline}</p>

        <div className="hero__actions">
          <a className="btn btn--light" href="#booking">
            Check Availability
          </a>
          <a className="btn btn--ghost-light" href="#gallery">
            View Gallery
          </a>
        </div>

        <div className="hero__rating">
          <StarRating
            rating={property.rating}
            size={15}
            label={`Rated ${property.rating} out of 5 from ${property.reviewCount} visitor reviews`}
          />
          <span className="hero__score">{property.rating.toFixed(1)}</span>
          <span className="hero__sep" aria-hidden="true">
            ·
          </span>
          <span>{property.reviewCount} Reviews</span>
        </div>
      </div>
    </section>
  )
}
