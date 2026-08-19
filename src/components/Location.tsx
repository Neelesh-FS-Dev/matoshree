import { address, mapLinks, property } from '../data/property'
import { Icon } from './ui/Icon'
import './Location.css'

/** Decorative contour motif — an illustration, not a map of the area. */
function ContourPlate() {
  const rings = [1, 2, 3, 4, 5, 6]
  return (
    <svg
      className="location__plate-art"
      viewBox="0 0 400 400"
      aria-hidden="true"
      focusable="false"
    >
      <g
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        transform="rotate(-16 200 200)"
      >
        {rings.map((ring) => (
          <ellipse
            key={ring}
            cx="200"
            cy="200"
            rx={26 + ring * 27}
            ry={18 + ring * 20}
            opacity={0.85 - ring * 0.1}
          />
        ))}
      </g>
    </svg>
  )
}

export function Location() {
  return (
    <section className="section section--sunk location" id="location">
      <div className="shell location__grid">
        <div className="location__body reveal">
          <p className="eyebrow">Location</p>
          <h2 className="h2">On the Panchgani–Mahabaleshwar road</h2>
          <p className="lede location__intro">
            Matoshree sits in Pangari, in a quiet residential pocket off the
            main hill road.
          </p>

          <address className="location__address">
            <Icon name="pin" size={20} />
            <span>
              {address.line1}
              <br />
              {address.line2}
              <br />
              {address.line3}
            </span>
          </address>

          <dl className="location__meta">
            <div>
              <dt>Plus Code</dt>
              <dd>{address.plusCode}</dd>
            </div>
            <div>
              <dt>Region</dt>
              <dd>{property.region}</dd>
            </div>
          </dl>

          <div className="location__actions">
            <a
              className="btn btn--primary"
              href={mapLinks.directions}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Icon name="directions" size={16} />
              Get Directions
            </a>
            <a
              className="btn btn--outline"
              href={mapLinks.listing}
              target="_blank"
              rel="noopener noreferrer"
            >
              Open in Google Maps
              <Icon name="external" size={15} />
            </a>
          </div>
        </div>

        <div className="location__plate reveal">
          <ContourPlate />
          <div className="location__plate-inner">
            <span className="location__marker">
              <Icon name="pin" size={22} />
            </span>
            <p className="location__plate-name">{property.name}</p>
            <p className="location__plate-code">{address.plusCode}</p>
          </div>
          <p className="location__plate-note">
            Illustration only — use Get Directions for live navigation.
          </p>
        </div>
      </div>
    </section>
  )
}
