import { mapLinks, property, reviewThemes } from '../data/property'
import { Icon } from './ui/Icon'
import { StarRating } from './ui/StarRating'
import './Reviews.css'

export function Reviews() {
  return (
    <section className="section reviews" id="reviews">
      <div className="shell">
        <header className="reviews__head reveal">
          <p className="eyebrow">Visitor Reviews</p>
          <h2 className="h2">What visitors have rated Matoshree</h2>
        </header>

        <div className="reviews__grid">
          <div className="reviews__score reveal">
            <p className="reviews__value">
              {property.rating.toFixed(1)}
              <span className="reviews__outof"> / 5</span>
            </p>
            <StarRating
              rating={property.rating}
              size={20}
              label={`Rated ${property.rating} out of 5`}
            />
            <p className="reviews__count">
              Based on {property.reviewCount} visitor reviews
            </p>
            <a
              className="btn btn--outline btn--sm reviews__link"
              href={mapLinks.listing}
              target="_blank"
              rel="noopener noreferrer"
            >
              Read reviews on Google
              <Icon name="external" size={15} />
            </a>
          </div>

          <div className="reviews__themes reveal">
            <h3 className="reviews__themes-title">
              What visitors write about most
            </h3>
            <ul>
              {reviewThemes.map((theme) => (
                <li key={theme.label}>
                  <Icon name={theme.icon} size={20} />
                  <div>
                    <p className="reviews__theme-label">{theme.label}</p>
                    <p className="reviews__theme-detail">{theme.detail}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p className="fine reviews__disclaimer reveal">
          The rating and review count shown here are taken from Matoshree's
          public listing and reflect reviews left by visitors. Individual review
          text is not reproduced on this site — follow the link above to read
          reviews in full.
        </p>
      </div>
    </section>
  )
}
