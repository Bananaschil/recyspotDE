// Site-wide settings for recyspot.de (German Wertstoffhöfe). The Belgian and Dutch sites live in their own repos.
export const SITE_URL = 'https://recyspot.de';
export const SITE_NAME = 'Recyspot';
// Logo wordmark: the second part is set in the signal colour.
export const WORDMARK = ['Recy', 'spot'];
export const CONTACT_EMAIL = 'recyspot@gmail.com';
// Operator for the Impressum (§ 5 DDG) and the Datenschutz page; same operator details as GermanyCompass.
export const OPERATOR = { name: 'Digital Realm', street: 'Nieuwe Hilstraat 11', city: '3311 VN Dordrecht', country: 'Niederlande' };
// Must match public/<key>.txt (IndexNow, see scripts/indexnow.mjs).
export const INDEXNOW_KEY = '6c7e86400b768501164c578fda5709dd';

// Lead partners. Paste the tracking links once the affiliate accounts are approved; an empty url hides the button.
export const PARTNERS = {
  entruempelung: {
    label: 'Entrümpelung anfragen',
    blurb: 'Ganze Wohnung, Keller oder Dachboden? Vergleiche kostenlos Angebote von Entrümpelungsfirmen in deiner Nähe.',
    label_en: 'House clearance',
    blurb_en: 'Clearing a flat, cellar or attic? Compare free quotes from clearance companies near you.',
    url: '',
  },
  container: {
    label: 'Container mieten',
    blurb: 'Zu viel für eine Fahrt? Ein Container wird geliefert und wieder abgeholt.',
    label_en: 'Rent a skip',
    blurb_en: 'Too much for one trip? A container is delivered and collected again.',
    url: '',
  },
  umzug: {
    label: 'Umzugsangebote einholen',
    blurb: 'Du ziehst um? Hol dir Angebote von Umzugsfirmen aus deiner Region.',
    label_en: 'Moving quotes',
    blurb_en: 'Moving house? Get quotes from removal companies in your area.',
    url: '',
  },
};
