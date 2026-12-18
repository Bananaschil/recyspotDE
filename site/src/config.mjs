// Site-wide settings for recyspot.de (German Wertstoffhöfe). The Belgian and Dutch sites live in their own repos.
export const SITE_URL = 'https://recyspot.de';
export const SITE_NAME = 'Recyspot';
// Logo wordmark: the second part is set in the signal colour.
export const WORDMARK = ['Recy', 'spot'];
export const CONTACT_EMAIL = 'recyspot@gmail.com';
// Must match public/<key>.txt (IndexNow, see scripts/indexnow.mjs).
export const INDEXNOW_KEY = '6c7e86400b768501164c578fda5709dd';

// Lead partners. Paste the tracking links once the affiliate accounts are approved; an empty url hides the button.
export const PARTNERS = {
  entruempelung: {
    label: 'Entrümpelung anfragen',
    blurb: 'Ganze Wohnung, Keller oder Dachboden? Vergleiche kostenlos Angebote von Entrümpelungsfirmen in deiner Nähe.',
    url: '',
  },
  container: {
    label: 'Container mieten',
    blurb: 'Zu viel für eine Fahrt? Ein Container wird geliefert und wieder abgeholt.',
    url: '',
  },
  umzug: {
    label: 'Umzugsangebote einholen',
    blurb: 'Du ziehst um? Hol dir Angebote von Umzugsfirmen aus deiner Region.',
    url: '',
  },
};
