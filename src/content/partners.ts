/** Thesis and LGU collaborators named on the public landing. */
export const DEVELOPMENT_PARTNERS =
  "UMak KALASAG DRRM and Pateros, Pasig, and Makati DRRMO" as const;

export const CCIS_ACADEMIC_URL = "https://www.umak.edu.ph/academics/college/ccis/" as const;

/**
 * Partner pages linked from the footer thesis line.
 * Prefer live Facebook pages; Pateros has no dedicated DRRMO page, so the LGU page is used.
 */
export const THESIS_PARTNER_FACEBOOK = {
  kalasag: "https://www.facebook.com/people/UMak-KALASAG-DRRM/61557246453652/",
  paterosDrrmo: "https://www.facebook.com/isangPateros",
  pasigDrrmo: "https://www.facebook.com/PasigCityDRRMO",
  makatiDrrmo: "https://www.facebook.com/makatidrrmoffice1",
} as const;

export const RESQLINK_PLATFORM_SUMMARY =
  `ResQLink is a disaster-response platform from a University of Makati thesis, developed with ${DEVELOPMENT_PARTNERS}. It is for citizens, rescuers, and local government units.` as const;

export const RESQLINK_THESIS_INTRO =
  `ResQLink comes from a University of Makati undergraduate thesis, developed with ${DEVELOPMENT_PARTNERS}.` as const;

export const THESIS_PARTNER_SAME_AS = [
  CCIS_ACADEMIC_URL,
  ...Object.values(THESIS_PARTNER_FACEBOOK),
] as const;