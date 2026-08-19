# Matoshree

Marketing site for **Matoshree (मातोश्री)** — a private villa on the
Panchgani–Mahabaleshwar road in Pangari, Maharashtra.

React 19 + Vite + TypeScript, plain CSS (no UI framework), single page.

## Commands

```bash
yarn        # install
yarn dev    # dev server
yarn build  # typecheck + production build
yarn lint   # oxlint
```

## Editing the site

Nearly everything the site shows lives in [`src/data/property.ts`](src/data/property.ts) —
copy, address, rating, gallery images, amenities and navigation. Components read
from it, so content changes rarely need a component edit.

### 1. Contact details (required before launch)

`contact` at the top of `src/data/property.ts` ships empty:

```ts
export const contact = {
  phone: '',
  whatsapp: '',
  email: '',
}
```

Until a channel is filled in, its button does not render — the booking form
still works and falls back to "Copy details". Add the property's real numbers
in full international form (`+919876543210`) to switch on the WhatsApp, Call and
Email actions. No booking backend is involved: the form composes an enquiry and
hands it to the guest's own WhatsApp, phone or mail app.

### 2. Photographs

`gallery` holds the images. Each entry has a `src`, an optional `fallbackSrc`
used automatically if the primary source fails, plus `alt`, `caption`,
`category` and intrinsic dimensions.

The hero banner is the daylight villa photograph. Because it is landscape and
the banner is full-height, narrow viewports are served a portrait crop of the
same image via `heroSources`; `heroFocus` sets the crop anchor on wide screens.

Two of the originally supplied Google-hosted URLs return HTTP 400 and are parked
in `unresolvedImageSources` rather than shipped as broken images. Replace them
with working URLs — or local files in `public/images/` — and add them to
`gallery` to restore those photographs.

Gallery categories (`Exterior`, `Grounds`, `Rooms`, `Amenities`, `Food & Drink`)
are declared up front; a category with no photographs is hidden automatically, so
adding room or food photos makes those filters appear with no code change.

### 3. Amenities

`amenities` lists only what the property listing confirms. Anything unconfirmed
belongs in `onRequestAmenities`, which renders as "Contact property" instead of
being claimed.

## Notes

- Ratings (4.3 from 42 reviews) come from the property's public listing. No
  review text is reproduced or invented — the reviews section shows the score
  and recurring themes, and links out for the full reviews.
- The location section links to Google Maps for directions; the circular motif
  is a decorative illustration and is labelled as such, not a map.
