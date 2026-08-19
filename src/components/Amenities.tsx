import { amenities, onRequestAmenities } from '../data/property'
import { Icon } from './ui/Icon'
import './Amenities.css'

export function Amenities() {
  return (
    <section className="section section--sunk amenities" id="amenities">
      <div className="shell">
        <header className="amenities__head reveal">
          <p className="eyebrow">Property Overview</p>
          <h2 className="h2">What the villa offers</h2>
        </header>

        <ul className="amenities__grid reveal">
          {amenities.map((amenity) => (
            <li key={amenity.label} className="amenity">
              <Icon name={amenity.icon} size={26} className="amenity__icon" />
              <h3 className="amenity__label">{amenity.label}</h3>
              <p className="amenity__detail">{amenity.detail}</p>
            </li>
          ))}
        </ul>

        <div className="amenities__ask reveal">
          <div className="amenities__ask-head">
            <h3 className="amenities__ask-title">Ask before you book</h3>
            <p className="fine">
              Not confirmed on the listing — please check these directly with
              the property.
            </p>
          </div>
          <ul className="amenities__ask-list">
            {onRequestAmenities.map((item) => (
              <li key={item.label}>
                <Icon name={item.icon} size={18} />
                <span>{item.label}</span>
                <span className="amenities__ask-tag">Contact property</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
