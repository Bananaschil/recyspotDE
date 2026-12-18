// Site-wide settings. Name chosen 16 Nov 2026 (recyspot.be / .nl / .com).
export const SITE_URL = 'https://recyspot.be';
export const SITE_NAME = 'Recyspot';
// Logo wordmark: the second part is set in the signal colour.
export const WORDMARK = ['Recy', 'spot'];
export const CONTACT_EMAIL = 'recyspot@gmail.com';

// Lead partners. Paste the tracking links once the affiliate accounts are approved.
// Each language has its own url; leave it empty to hide that button on pages in that language.
export const PARTNERS = {
  ontruiming: {
    label: { nl: 'Woning laten ontruimen', fr: 'Vider une maison' },
    blurb: {
      nl: 'Hele woning of zolder leeg? Vergelijk gratis offertes van ontruimers bij jou in de buurt.',
      fr: 'Une maison ou un grenier entier à vider ? Comparez gratuitement les devis de sociétés de débarras près de chez vous.',
    },
    url: { nl: '', fr: '' }, // nl: De Klantenwerving; fr: De Klantenwerving FR or Bobex (vide-maison / débarras)
  },
  container: {
    label: { nl: 'Afvalcontainer huren', fr: 'Louer un conteneur' },
    blurb: {
      nl: 'Te veel voor één rit? Een container wordt bezorgd en weer opgehaald.',
      fr: 'Trop pour un seul trajet ? Un conteneur est livré puis repris chez vous.',
    },
    url: { nl: '', fr: '' }, // direct deal with a container webshop (no affiliate programme exists)
  },
  verhuizen: {
    label: { nl: 'Verhuisofferte aanvragen', fr: 'Devis de déménagement' },
    blurb: {
      nl: 'Ga je verhuizen? Vraag offertes aan bij verhuizers in je regio.',
      fr: 'Vous déménagez ? Demandez des devis à des déménageurs de votre région.',
    },
    url: { nl: '', fr: '' }, // nl: NLCompass moving partner or OfferteAdviseur; fr: Sirelo
  },
};
