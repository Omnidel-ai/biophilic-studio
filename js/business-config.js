/**
 * Single source of truth for public business contact & location.
 * Update phone / WhatsApp / email / maps here — page links are wired from this file.
 * Do not invent values; leave fields empty and document in BUSINESS_INFORMATION_REQUIRED.md.
 */
window.BS_BUSINESS = {
  brandName: 'Biophilic Studio',
  parentBrand: 'karmyog Vātika',
  legalName: 'Biophilic Studio — karmyog Vātika',
  website: 'https://biophilic-studio.vercel.app/',
  parentUrl: 'https://www.vatika.ai/',
  email: 'connect@ky21c.org',

  /**
   * Approved booking phone (2026-12-05 owner instruction).
   * Matches vatika.ai Operations — Panna Dhar WhatsApp/Call.
   * Previous Biophilic Studio booking display +91 91472 46587 is retired for booking CTAs.
   */
  phoneDisplay: '+91 91239 87344',
  phoneE164: '+919123987344',
  phoneDigits: '919123987344',
  bookingPhoneSource: 'Owner-approved booking number; vatika.ai Operations — Panna Dhar',

  operationsContact: {
    name: 'Panna Dhar',
    role: 'Operations',
    source: 'https://www.vatika.ai/ contact block (live) + karmyog-vatika Contact.tsx label',
  },

  whatsappPrefill:
    "Hi, I'd like to book Biophilic Studio (podcast studio) at Downtown Mall, New Town.",

  /**
   * OPERATIONS CONFIRMATION REQUIRED — OPENING HOURS.
   * Studio opening hours are NOT confirmed by Operations, so none are published
   * (no hours text, no OpeningHoursSpecification). Do not add hours until Operations
   * confirms them in writing; then restore from docs/OPERATIONS_CONFIRMATION_OPENING_HOURS.md.
   * Parent Vātika hours are managed in the karmyog-vatika repo and are NOT changed here.
   */
  hoursConfirmed: false,

  /**
   * ADDRESS RECONCILIATION (do not invent sameness)
   * - Parent Vatika source (karmyog-vatika/src/lib/company.ts + vatika.ai):
   *   F-127, First Floor, Downtown Mall, Uniworld City Commercial Complex, New Town, Kolkata 700156
   *   Live vatika.ai also prints Block-C.
   * - Prior Biophilic Studio copy: Shop No. 127, Downtown Mall…
   * - Status: same mall/complex/PIN verified; unit label Shop 127 vs F-127 + Block-C
   *   requires on-site signage confirmation with Operations before treating as identical.
   */
  address: {
    unitPrimary: 'F-127, First Floor',
    unitAlternateLegacy: 'Shop No. 127',
    block: 'Block-C',
    building: 'Downtown Mall',
    complex: 'Uniworld City Commercial Complex',
    locality: 'New Town',
    city: 'Kolkata',
    region: 'West Bengal',
    postalCode: '700156',
    country: 'IN',
    countryName: 'India',
    /**
     * Parent-website verified line (Phase 2 owner confirmation of Block-C wording).
     * Legacy "Shop No. 127" may still appear on older materials — confirm entrance signage.
     */
    displayLine:
      'F-127, First Floor, Downtown Mall (Block-C), Uniworld City Commercial Complex, New Town, Kolkata 700156',
    streetAddressForSchema:
      'F-127, First Floor, Downtown Mall (Block-C), Uniworld City Commercial Complex',
    reconciliationStatus: 'parent_verified_pending_entrance_photo',
  },

  /**
   * Downtown Mall centroid from OpenStreetMap (2026-12-05 lookup).
   * Exact unit Place ID still required from owner / Operations.
   */
  geo: {
    latitude: 22.5592051,
    longitude: 88.4954541,
    source: 'OpenStreetMap Downtown Mall, Action Area III, New Town',
    placeId: '',
  },

  maps: {
    searchQuery:
      'F-127, Downtown Mall, Uniworld City Commercial Complex, New Town, Kolkata 700156',
    searchUrl:
      'https://www.google.com/maps/search/?api=1&query=F-127%2C+Downtown+Mall%2C+Uniworld+City+Commercial+Complex%2C+New+Town%2C+Kolkata+700156',
    directionsUrl:
      'https://www.google.com/maps/dir/?api=1&destination=F-127%2C+Downtown+Mall%2C+New+Town%2C+Kolkata+700156',
    embedUrl:
      'https://maps.google.com/maps?q=Downtown+Mall%2C+Action+Area+III%2C+New+Town%2C+Kolkata&z=16&output=embed',
  },

  googleFormEmbed:
    'https://docs.google.com/forms/d/e/1FAIpQLSd0h8d5PgoC9ov9nOaEWz28xPliAnVScFntBrZxCQ1yuYYPgA/viewform?embedded=true',
  googleFormPublic:
    'https://docs.google.com/forms/d/e/1FAIpQLSd0h8d5PgoC9ov9nOaEWz28xPliAnVScFntBrZxCQ1yuYYPgA/viewform',

  social: {
    whatsapp: 'https://wa.me/919123987344',
    instagram: '',
    facebook: '',
    linkedin: '',
  },

  /**
   * Analytics — leave ga4MeasurementId EMPTY until the owner supplies the real
   * "G-XXXXXXXXXX" ID from the existing GA4 property (never invent or create a duplicate).
   * While empty, no analytics script loads and no cookies are set.
   */
  analytics: {
    ga4MeasurementId: '',
    analyticsStorageDefault: 'granted', // owner/legal to confirm; 'denied' until a consent banner exists
    respectDoNotTrack: true,
  },

  /**
   * Promotional videos — leave empty until approved files are in /videos/.
   */
  promoVideos: [],

  packages: [
    { name: 'Hourly studio rental', price: '1000', unit: 'hour' },
    { name: '4-hour studio package', price: '3500', unit: '4 hours' },
    { name: '6-hour studio package', price: '5000', unit: '6 hours' },
    { name: 'Full-day 8.5-hour studio package', price: '7000', unit: '8.5 hours' },
  ],

  primaryLocalKeywords: [
    'Podcast Studio in New Town',
    'Podcast Studio New Town Kolkata',
    'Podcast Studio Near Me',
    'Podcast Recording Studio New Town',
    'Video Podcast Studio Kolkata',
  ],
}
