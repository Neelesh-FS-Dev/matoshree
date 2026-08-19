import { address, mapLinks, navLinks, property } from '../data/property'
import { Icon } from './ui/Icon'
import './Footer.css'

export function Footer() {
  return (
    <footer className="footer">
      <div className="shell footer__grid">
        <div className="footer__brand">
          <span className="footer__script" aria-hidden="true">
            {property.nameDevanagari}
          </span>
          <p className="footer__name">{property.name}</p>
          <p className="footer__tagline">{property.tagline}</p>
        </div>

        <div className="footer__col">
          <h2 className="footer__heading">Explore</h2>
          <ul>
            {navLinks.map((link) => (
              <li key={link.id}>
                <a href={`#${link.id}`}>{link.label}</a>
              </li>
            ))}
            <li>
              <a href="#booking">Check Availability</a>
            </li>
          </ul>
        </div>

        <div className="footer__col">
          <h2 className="footer__heading">Find us</h2>
          <address>
            {address.line1}
            <br />
            {address.line2}
            <br />
            {address.line3}
          </address>
          <a
            className="footer__map-link"
            href={mapLinks.directions}
            target="_blank"
            rel="noopener noreferrer"
          >
            Get Directions
            <Icon name="arrowRight" size={15} />
          </a>
        </div>
      </div>

      <div className="shell footer__base">
        <p>
          © {new Date().getFullYear()} {property.name}, {property.region}.
        </p>
        <p>Photographs supplied by the property.</p>
      </div>
    </footer>
  )
}
