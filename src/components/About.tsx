import { gallery, property } from '../data/property'
import { SmartImage } from './ui/SmartImage'
import './About.css'

const facts = [
  { term: 'Property', detail: property.type },
  { term: 'Setting', detail: 'Pangari, Panchgani–Mahabaleshwar Rd' },
  { term: 'Best for', detail: 'Families & groups travelling together' },
  { term: 'Guest rating', detail: `${property.rating} / 5 · ${property.reviewCount} reviews` },
]

const aboutImage = gallery[2] ?? gallery[0]

export function About() {
  return (
    <section className="section about" id="stay">
      <div className="shell about__grid">
        <div className="about__media reveal">
          <SmartImage
            src={aboutImage.src}
            fallbackSrc={aboutImage.fallbackSrc}
            alt={aboutImage.alt}
            width={aboutImage.width}
            height={aboutImage.height}
            ratio="4 / 5"
            sizes="(min-width: 900px) 44vw, 100vw"
            className="about__img"
          />
        </div>

        <div className="about__body reveal">
          <p className="eyebrow">The Stay</p>
          <h2 className="h2">
            A whole house in the hills, kept for one family at a time
          </h2>

          <div className="about__copy">
            <p className="lede">
              Matoshree is a private villa on the road between Panchgani and
              Mahabaleshwar, set back from the traffic in the quiet of Pangari.
              For the length of your stay the bungalow is yours alone.
            </p>
            <p>
              The house is built across three levels, with railed balconies
              looking out over the garden and tall trees standing close on every
              side. There is room to spread out indoors and parking behind the
              property's own gates — the kind of place a family or a group of
              friends can take over completely.
            </p>
            <p>
              Days here tend to run slowly: mornings on a balcony with tea, the
              hill roads and viewpoints of the region within reach, and everyone
              back under one roof by evening.
            </p>
          </div>

          <dl className="about__facts">
            {facts.map((fact) => (
              <div key={fact.term}>
                <dt>{fact.term}</dt>
                <dd>{fact.detail}</dd>
              </div>
            ))}
          </dl>

          <p className="fine about__note">
            {property.nameDevanagari} — “Matoshree” is a Marathi honorific for
            the mother of the house.
          </p>
        </div>
      </div>
    </section>
  )
}
