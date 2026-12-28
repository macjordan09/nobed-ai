# Image manifest

Source of truth: `src/lib/images.ts`. The public credits page (`/credits`) and all alt text read from it.
Update both files together. Licences were taken from `public/hospitals/photos/CREDITS.json`; open each source
page and re-check the licence before launch.

## Photographs in use

| File | Subject | Photographer | Licence | Used on |
|---|---|---|---|---|
| `korle-bu.jpg` | Korle Bu Teaching Hospital, Accra | Fquasie | CC BY-SA 4.0 | Home hero, demo results, capacity list |
| `kath.jpg` | Komfo Anokye Teaching Hospital, Kumasi | OER Africa | CC BY 2.0 | Kumasi case (home and demo), evidence, demo results, capacity list, pilot holding page |
| `ridge.jpg` | Greater Accra Regional Hospital (Ridge), Accra | Amuzujoe | CC BY-SA 4.0 | Home "For hospitals", demo results, capacity list, funders holding page |
| `ugmc.jpg` | University of Ghana Medical Centre, Accra | Jwale2 | CC BY-SA 4.0 | Accra case (home and demo), demo results, trust |
| `tamale.jpg` | Tamale Teaching Hospital, Tamale | Masssly | CC BY-SA 4.0 | Northern case (home and demo), demo results, capacity list |

All five were compared with their originals on 28 December 2026 and match.

Originals:
[Korle Bu](https://commons.wikimedia.org/wiki/File:Korle-Bu_hospital.jpg),
[KATH](https://commons.wikimedia.org/wiki/File:Komfo%20Anokye%20Teaching%20Hospital%2C%20Kumasi%2C%20Ghana.jpg),
[Ridge](https://commons.wikimedia.org/wiki/File:Ridge_Hospital_Accra.jpg),
[UGMC](https://commons.wikimedia.org/wiki/File:University_of_Ghana_Medical_Centre_07.jpg),
[Tamale](https://commons.wikimedia.org/wiki/File:Tamale_Teaching_Hospital_4.jpg).

## How each licence is met

- **Attribution:** `/credits` names the photographer, links the licence and the original, and says what was
  changed. Every page footer names the licences and links there.
- **Share-alike (CC BY-SA 4.0: Korle Bu, Ridge, UGMC, Tamale):** resizing, cropping and
  compressing may count as adapting the photo. An adapted photo must stay under CC BY-SA 4.0, and `/credits`
  says so. This covers the adapted image. Placing a photo on a page is generally treated as a collection, so
  it should not extend to the site's text, code or design. Take care with anything that merges a photo and
  original artwork into one image file, such as a poster or social card: that whole image may need the same
  licence.
- **CC BY 2.0 (KATH):** attribution only.
- No licence implies endorsement. `/credits` says a photo does not make a hospital a partner.

This is a plain reading of the licences, not legal advice.

## Photo to source

These slots show a finished colour block with a line illustration. Set the slot in `PHOTO_SLOTS`
(`src/lib/images.ts`) to swap in a photo; no layout change is needed.

| Slot | Needed | Now |
|---|---|---|
| `families` | A Ghanaian family being helped at a hospital. Dignified, no distress, written consent. | Green block, family illustration |
| `ambulance` | A Ghanaian ambulance or emergency team at work. Written permission from the service and the people shown. | Black block, ambulance illustration |
| `hero` (upgrade) | A Ghanaian clinician or ambulance team. Written consent. Frame is about 4:5; `focus` sets the crop. | Korle Bu building photo |

Do not use photos lifted from the National Ambulance Service or Ghana Health Service websites, or Covid-era
stock from the United States.

## Removed

| File | Why |
|---|---|
| `cape-coast.jpg` | Deleted 27 December 2026. News image with no verified licence. No page, component or seed data uses it, and `tests/copy.test.ts` fails if it returns. Add it again only with a verified licence and a credit. |
