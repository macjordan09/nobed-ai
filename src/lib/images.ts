// Image manifest. Pages, alt text and the /credits page all read from here, so
// attribution cannot drift from what is on screen. docs/IMAGE-MANIFEST.md is
// the human-readable copy.

export interface SiteImage {
  file: string;
  width: number;
  height: number;
  subject: string;
  alt: string;
  artist: string;
  licence: string;
  licenceUrl: string;
  source: string;
  /** CSS object-position, so a crop keeps its subject. */
  focus: string;
}

const BY_SA_4 = { licence: "CC BY-SA 4.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/" };

export const IMAGES = {
  korleBu: { file: "/hospitals/photos/korle-bu.jpg", width: 1400, height: 1076, subject: "Korle Bu Teaching Hospital, Accra", alt: "Korle Bu Teaching Hospital in Accra, seen from the road", artist: "Fquasie", ...BY_SA_4, source: "https://commons.wikimedia.org/wiki/File:Korle-Bu_hospital.jpg", focus: "50% 60%" },
  kath: { file: "/hospitals/photos/kath.jpg", width: 1400, height: 1050, subject: "Komfo Anokye Teaching Hospital, Kumasi", alt: "Komfo Anokye Teaching Hospital in Kumasi behind a green lawn", artist: "OER Africa", licence: "CC BY 2.0", licenceUrl: "https://creativecommons.org/licenses/by/2.0/", source: "https://commons.wikimedia.org/wiki/File:Komfo%20Anokye%20Teaching%20Hospital%2C%20Kumasi%2C%20Ghana.jpg", focus: "50% 50%" },
  ridge: { file: "/hospitals/photos/ridge.jpg", width: 1400, height: 1050, subject: "Greater Accra Regional Hospital (Ridge), Accra", alt: "The Greater Accra Regional Hospital building in Accra", artist: "Amuzujoe", ...BY_SA_4, source: "https://commons.wikimedia.org/wiki/File:Ridge_Hospital_Accra.jpg", focus: "50% 55%" },
  ugmc: { file: "/hospitals/photos/ugmc.jpg", width: 1400, height: 1050, subject: "University of Ghana Medical Centre, Accra", alt: "The University of Ghana Medical Centre in Accra", artist: "Jwale2", ...BY_SA_4, source: "https://commons.wikimedia.org/wiki/File:University_of_Ghana_Medical_Centre_07.jpg", focus: "50% 55%" },
  tamale: { file: "/hospitals/photos/tamale.jpg", width: 1400, height: 788, subject: "Tamale Teaching Hospital, Tamale", alt: "Tamale Teaching Hospital in northern Ghana", artist: "Masssly", ...BY_SA_4, source: "https://commons.wikimedia.org/wiki/File:Tamale_Teaching_Hospital_4.jpg", focus: "50% 50%" },
} satisfies Record<string, SiteImage>;

export type ImageKey = keyof typeof IMAGES;

/**
 * Photo slots. To swap a picture, add the new photo to IMAGES and point the
 * slot at it. `null` renders the finished colour block with its illustration.
 * Two slots stay null until a rights-cleared Ghanaian photo exists; see
 * docs/IMAGE-MANIFEST.md.
 */
export const PHOTO_SLOTS: Record<"hero" | "families" | "hospitals" | "ambulance", ImageKey | null> = {
  hero: "korleBu",
  families: null,
  hospitals: "ridge",
  ambulance: null,
};
