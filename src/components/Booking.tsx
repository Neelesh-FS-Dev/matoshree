import { useCallback, useEffect, useId, useMemo, useState } from 'react'
import {
  contact,
  hasEmail,
  hasPhone,
  hasWhatsApp,
  mapLinks,
  property,
} from '../data/property'
import { Icon } from './ui/Icon'
import './Booking.css'

const GUEST_OPTIONS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'More than 10']

const dateFormatter = new Intl.DateTimeFormat('en-IN', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
})

/** Local calendar date, not UTC — a UTC shift would offset the minimum by a day. */
function toISODate(date: Date) {
  const month = `${date.getMonth() + 1}`.padStart(2, '0')
  const day = `${date.getDate()}`.padStart(2, '0')
  return `${date.getFullYear()}-${month}-${day}`
}

function shiftDays(iso: string, days: number) {
  const [year, month, day] = iso.split('-').map(Number)
  return toISODate(new Date(year, month - 1, day + days))
}

function formatDate(iso: string) {
  const [year, month, day] = iso.split('-').map(Number)
  return dateFormatter.format(new Date(year, month - 1, day))
}

function countNights(from: string, to: string) {
  const [fy, fm, fd] = from.split('-').map(Number)
  const [ty, tm, td] = to.split('-').map(Number)
  const ms = new Date(ty, tm - 1, td).getTime() - new Date(fy, fm - 1, fd).getTime()
  return Math.round(ms / 86_400_000)
}

type Enquiry = {
  checkIn: string
  checkOut: string
  guests: string
  nights: number
}

const anyChannel = hasWhatsApp || hasPhone || hasEmail

export function Booking() {
  const fieldId = useId()
  const today = useMemo(() => toISODate(new Date()), [])

  const [checkIn, setCheckIn] = useState('')
  const [checkOut, setCheckOut] = useState('')
  const [guests, setGuests] = useState('2')
  const [error, setError] = useState<string | null>(null)
  const [enquiry, setEnquiry] = useState<Enquiry | null>(null)
  const [isCopied, setIsCopied] = useState(false)

  /* Any edit invalidates the summary below, so it can never go stale. */
  const reset = useCallback(() => {
    setEnquiry(null)
    setError(null)
    setIsCopied(false)
  }, [])

  useEffect(() => {
    if (!isCopied) return
    const timer = window.setTimeout(() => setIsCopied(false), 2500)
    return () => window.clearTimeout(timer)
  }, [isCopied])

  const submit = useCallback(
    (event: { preventDefault: () => void }) => {
      event.preventDefault()
      if (!checkIn || !checkOut) {
        setError('Please choose both a check-in and a check-out date.')
        setEnquiry(null)
        return
      }
      if (countNights(checkIn, checkOut) < 1) {
        setError('Check-out needs to be at least one night after check-in.')
        setEnquiry(null)
        return
      }
      setError(null)
      setEnquiry({
        checkIn,
        checkOut,
        guests,
        nights: countNights(checkIn, checkOut),
      })
    },
    [checkIn, checkOut, guests],
  )

  const message = useMemo(() => {
    if (!enquiry) return ''
    return [
      `Hello ${property.name}, I would like to check availability.`,
      '',
      `Check-in: ${formatDate(enquiry.checkIn)}`,
      `Check-out: ${formatDate(enquiry.checkOut)}`,
      `Nights: ${enquiry.nights}`,
      `Guests: ${enquiry.guests}`,
      '',
      'Could you please confirm availability and tariff?',
    ].join('\n')
  }, [enquiry])

  const copyDetails = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(message)
      setIsCopied(true)
    } catch {
      setError('Could not copy automatically — please select the details above.')
    }
  }, [message])

  const whatsappHref = `https://wa.me/${contact.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`
  const mailtoHref = `mailto:${contact.email}?subject=${encodeURIComponent(
    `Availability enquiry — ${property.name}`,
  )}&body=${encodeURIComponent(message)}`

  return (
    <section className="section booking" id="booking">
      <div className="shell booking__grid">
        <div className="booking__intro reveal">
          <p className="eyebrow">Reservations</p>
          <h2 className="h2">Plan your stay at Matoshree</h2>
          <p className="lede booking__lede">
            Choose your dates and send them straight to the property. Availability
            and tariff are confirmed by Matoshree directly.
          </p>

          <ul className="booking__points">
            <li>
              <Icon name="villa" size={18} />
              The whole villa, for your group alone
            </li>
            <li>
              <Icon name="family" size={18} />
              Suited to families and groups
            </li>
            <li>
              <Icon name="car" size={18} />
              Parking on the property
            </li>
          </ul>

          {!anyChannel ? (
            <p className="fine booking__fallback">
              Phone and messaging details for Matoshree are published on its
              Google listing.{' '}
              <a href={mapLinks.listing} target="_blank" rel="noopener noreferrer">
                Open the listing
              </a>
              .
            </p>
          ) : null}
        </div>

        <div className="booking__card panel reveal">
          <div className="booking__card-head">
            <h3 className="booking__card-title">Check availability</h3>
            <span className="booking__badge">{property.type}</span>
          </div>

          <form className="booking__form" onSubmit={submit} noValidate>
            <div className="booking__dates">
              <div className="field">
                <label htmlFor={`${fieldId}-in`}>Check-in</label>
                <input
                  id={`${fieldId}-in`}
                  type="date"
                  value={checkIn}
                  min={today}
                  onChange={(event) => {
                    setCheckIn(event.target.value)
                    reset()
                  }}
                />
              </div>
              <div className="field">
                <label htmlFor={`${fieldId}-out`}>Check-out</label>
                <input
                  id={`${fieldId}-out`}
                  type="date"
                  value={checkOut}
                  min={checkIn ? shiftDays(checkIn, 1) : shiftDays(today, 1)}
                  onChange={(event) => {
                    setCheckOut(event.target.value)
                    reset()
                  }}
                />
              </div>
            </div>

            <div className="field">
              <label htmlFor={`${fieldId}-guests`}>Guests</label>
              <select
                id={`${fieldId}-guests`}
                value={guests}
                onChange={(event) => {
                  setGuests(event.target.value)
                  reset()
                }}
              >
                {GUEST_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option === 'More than 10'
                      ? option
                      : `${option} ${option === '1' ? 'guest' : 'guests'}`}
                  </option>
                ))}
              </select>
            </div>

            {error ? (
              <p className="booking__error" role="alert">
                {error}
              </p>
            ) : null}

            <button type="submit" className="btn btn--primary btn--block">
              Check Availability
            </button>
          </form>

          {enquiry ? (
            <div className="booking__result" role="status">
              <p className="booking__result-title">
                <Icon name="check" size={17} />
                Your enquiry is ready
              </p>
              <dl className="booking__summary">
                <div>
                  <dt>Check-in</dt>
                  <dd>{formatDate(enquiry.checkIn)}</dd>
                </div>
                <div>
                  <dt>Check-out</dt>
                  <dd>{formatDate(enquiry.checkOut)}</dd>
                </div>
                <div>
                  <dt>Nights</dt>
                  <dd>{enquiry.nights}</dd>
                </div>
                <div>
                  <dt>Guests</dt>
                  <dd>{enquiry.guests}</dd>
                </div>
              </dl>

              <div className="booking__result-actions">
                {hasWhatsApp ? (
                  <a
                    className="btn btn--primary btn--sm"
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Icon name="whatsapp" size={16} />
                    Send on WhatsApp
                  </a>
                ) : null}
                {hasPhone ? (
                  <a className="btn btn--outline btn--sm" href={`tel:${contact.phone}`}>
                    <Icon name="phone" size={15} />
                    Call
                  </a>
                ) : null}
                {hasEmail ? (
                  <a className="btn btn--outline btn--sm" href={mailtoHref}>
                    <Icon name="mail" size={15} />
                    Email
                  </a>
                ) : null}
                <button
                  type="button"
                  className="btn btn--outline btn--sm"
                  onClick={copyDetails}
                >
                  {isCopied ? 'Copied' : 'Copy details'}
                </button>
              </div>
            </div>
          ) : null}

          <p className="fine booking__note">
            No payment is taken on this site — your dates are sent to the
            property so they can confirm.
          </p>
        </div>
      </div>
    </section>
  )
}
