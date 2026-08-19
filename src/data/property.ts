/**
 * Single source of truth for every piece of Matoshree content on the site.
 *
 * Editing this file is the intended way to update the website — no component
 * hardcodes an image URL, address, phone number or piece of copy.
 */

import type { IconName } from '../components/ui/Icon'

/* -------------------------------------------------------------------------- */
/*  Contact — FILL THESE IN                                                    */
/* -------------------------------------------------------------------------- */

/**
 * The property's contact channels. Leave a field as an empty string and the
 * matching button simply does not render — the site stays correct rather than
 * shipping a dead link. Phone numbers should be in full international form,
 * e.g. '+919876543210'.
 */
export const contact = {
  phone: '',
  whatsapp: '',
  email: '',
} as const

/** A channel counts as configured only once it holds a real, dialable number. */
export const hasPhone = /^\+?\d{8,15}$/.test(contact.phone)
export const hasWhatsApp = /^\+?\d{8,15}$/.test(contact.whatsapp)
export const hasEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact.email)

/* -------------------------------------------------------------------------- */
/*  Identity                                                                   */
/* -------------------------------------------------------------------------- */

export const property = {
  name: 'Matoshree',
  nameDevanagari: 'मातोश्री',
  type: 'Private Villa',
  tagline: 'A peaceful private villa in the hills of Panchgani.',
  region: 'Panchgani, Maharashtra',
  rating: 4.3,
  reviewCount: 42,
} as const

export const address = {
  line1: 'C-144, Devgandhar Bungalow',
  line2: 'Panchgani - Mahabaleshwar Rd, Nandanwan',
  line3: 'Pangari, Maharashtra 412805',
  plusCode: 'WQH9+Q2 Pangari, Maharashtra',
} as const

export const fullAddress = `${address.line1}, ${address.line2}, ${address.line3}`

/* -------------------------------------------------------------------------- */
/*  Map links — deep links only, no embedded/imitation map                     */
/* -------------------------------------------------------------------------- */

const mapQuery = encodeURIComponent(`${property.name}, ${fullAddress}`)

export const mapLinks = {
  directions: `https://www.google.com/maps/dir/?api=1&destination=${mapQuery}`,
  listing: `https://www.google.com/maps/search/?api=1&query=${mapQuery}`,
} as const

/* -------------------------------------------------------------------------- */
/*  Gallery                                                                    */
/* -------------------------------------------------------------------------- */

export type GalleryCategoryId =
  | 'exterior'
  | 'grounds'
  | 'rooms'
  | 'amenities'
  | 'dining'

export type GalleryImage = {
  id: string
  /** Primary source. */
  src: string
  /** Served if `src` is unreachable or expires. Local images need no fallback. */
  fallbackSrc?: string
  /** Describes what is actually visible in the photograph. */
  alt: string
  /** Short caption shown in the lightbox. */
  caption: string
  category: GalleryCategoryId
  width: number
  height: number
}

/**
 * Categories are declared up front so the owner can add photographs later
 * without touching a component — a category with no images is hidden
 * automatically by the gallery.
 */
export const galleryCategories: { id: GalleryCategoryId; label: string }[] = [
  { id: 'exterior', label: 'Exterior' },
  { id: 'grounds', label: 'Grounds' },
  { id: 'rooms', label: 'Rooms' },
  { id: 'amenities', label: 'Amenities' },
  { id: 'dining', label: 'Food & Drink' },
]

export const gallery: GalleryImage[] = [
  {
    id: 'villa-exterior',
    src: '/images/matoshree-villa-daylight.jpg',
    fallbackSrc: '/images/matoshree-villa-exterior.jpg',
    alt: 'The Matoshree villa in daylight — a three-storey stone and stucco bungalow with railed balconies on each floor, framed by trees and potted plants under a clear sky',
    caption: 'The villa in daylight',
    category: 'exterior',
    width: 1520,
    height: 1035,
  },
  {
    id: 'evening-poolside',
    src: 'https://lh3.googleusercontent.com/gps-cs-s/AHRPTWkfrShnQ5QGGpAt31qcjFceyygU7bm5PwCtfUHZIO1B8OSTUwvrxhZw7R5Qc1lBj6yCPMQXvByupaPoflSRDkKgxycw98dD2lUXEsaMFw4Sd2plKt8JWJ2iECRuC92OADKhuF0JNQ=s1016-k-no',
    fallbackSrc: '/images/matoshree-evening-poolside.jpg',
    alt: 'Matoshree after dark, its balconies and ground-floor arches lit warmly, with a pool and tiled deck in the foreground',
    caption: 'Evenings by the water',
    category: 'grounds',
    width: 762,
    height: 1016,
  },
  {
    id: 'entrance',
    src: 'https://lh3.googleusercontent.com/gps-cs-s/AHRPTWmdDmMJDwyAD242CW7dU2w2m_CoWf-FDn2FcE0_nMY8KQsMQsHzgzoZfQHEMW-3vHJW6jfWuctxIEk7UAUSSLvrDdzAoeA8ra-sFDW_k0jJoE3ukZ453k5_fWqlNAzQGoVTGilN=s773-k-no',
    fallbackSrc: '/images/matoshree-entrance.jpg',
    alt: 'The gated entrance to Matoshree, with the मातोश्री nameplate on white patterned gates and tall trees rising behind the villa',
    caption: 'The gate on the Panchgani–Mahabaleshwar road',
    category: 'exterior',
    width: 773,
    height: 580,
  },
]

/**
 * Two of the originally supplied Google-hosted photo URLs return HTTP 400 and
 * were left out rather than shipped as broken images. Drop working URLs (or
 * local paths under /public/images) into `gallery` above to restore them.
 */
export const unresolvedImageSources: string[] = [
  'https://lh3.googleusercontent.com/gps-cs-s/AHRPTWlqrEQR5ulUGddX7ss46Am5ibmjZZ6wf0lQfLrFxJxskO4dHLXal_ISDQ2GZqVQ1xe8mGvB8-j_JVRwKWuwxKOfX8qVyBoMTYsdz7FGQQHNVPJQnG8nbsSeebBq8CAVf7QaF6is9Z56FRF=s870-k-no',
  'https://lh3.googleusercontent.com/gps-cs-s/AHRPTWm-qyjEuhTy8oUs7GAhg1k2ZLPzLL5OwEjGJ5iKpI6AVOy-bqPFiH1sqbvqqObhw9HcKUyoDs098vWCa6gt3phhvJFlOPG_n29EDalLz94j1ccz3e0sE5O6kBJ8EY61sb3S7CXpg=s1289-k-no',
]

/** The photograph used for the hero banner. */
export const heroImage =
  gallery.find((image) => image.id === 'villa-exterior') ?? gallery[0]

/**
 * Framing for the hero crop. Short, wide viewports trim the most from the top
 * and bottom, so the anchor sits above centre to keep the roofline in frame.
 */
export const heroFocus = 'center 42%'

/**
 * Narrow viewports would crop this landscape photograph down to a sliver of
 * wall, so they are served a portrait crop of the same image instead.
 */
export const heroSources = [
  {
    media: '(max-width: 700px)',
    srcSet: '/images/matoshree-villa-daylight-portrait.jpg',
  },
]

/* -------------------------------------------------------------------------- */
/*  Amenities                                                                  */
/* -------------------------------------------------------------------------- */

export type Amenity = {
  icon: IconName
  label: string
  detail: string
}

/** Confirmed by the property listing. */
export const amenities: Amenity[] = [
  {
    icon: 'villa',
    label: 'Private Villa',
    detail: 'The bungalow is yours for the stay — no shared floors or lobbies.',
  },
  {
    icon: 'family',
    label: 'Family Friendly',
    detail: 'Set up for families and groups travelling together.',
  },
  {
    icon: 'leaf',
    label: 'Peaceful Location',
    detail: 'A quiet residential pocket away from the town centre.',
  },
  {
    icon: 'bed',
    label: 'Spacious Rooms',
    detail: 'Generously sized rooms with room to spread out.',
  },
  {
    icon: 'car',
    label: 'Parking',
    detail: 'Parking on the property, behind its own gates.',
  },
  {
    icon: 'mountain',
    label: 'Scenic Surroundings',
    detail: 'Tall trees and hill country on every side.',
  },
]

/**
 * Things guests commonly ask about that the listing does not confirm. Shown as
 * "Contact property" rather than claimed — the poolside appears in one of the
 * property photographs but is not part of the confirmed amenity list.
 */
export const onRequestAmenities: { icon: IconName; label: string }[] = [
  { icon: 'pool', label: 'Pool access' },
  { icon: 'dining', label: 'Meals & kitchen' },
  { icon: 'wifi', label: 'Wi‑Fi' },
  { icon: 'bed', label: 'Bedroom count & tariff' },
]

/* -------------------------------------------------------------------------- */
/*  Reviews — ratings only. No review text is reproduced or invented.          */
/* -------------------------------------------------------------------------- */

export const reviewThemes: { icon: IconName; label: string; detail: string }[] =
  [
    {
      icon: 'family',
      label: 'Family & group stays',
      detail: 'Visitors write about coming here with family and larger groups.',
    },
    {
      icon: 'leaf',
      label: 'Ambience',
      detail: 'The setting and atmosphere of the property come up often.',
    },
    {
      icon: 'sparkle',
      label: 'Cleanliness',
      detail: 'How the villa is kept is a recurring theme in reviews.',
    },
    {
      icon: 'dining',
      label: 'Food & service',
      detail: 'Guests mention the food and the hosting during their stay.',
    },
  ]

/* -------------------------------------------------------------------------- */
/*  Navigation                                                                 */
/* -------------------------------------------------------------------------- */

export const navLinks = [
  { id: 'stay', label: 'Stay' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'amenities', label: 'Amenities' },
  { id: 'reviews', label: 'Reviews' },
  { id: 'location', label: 'Location' },
] as const
