/** What cleaning prices don't cover (Tatiana, Dec 16 2026). Used on the Terms page and service pages. */
export const EXCLUSIONS = [
  {
    short: 'Homes beyond normal condition',
    full: 'Our quotes and prices are for homes in normal condition. Homes beyond a normal cleaning scope, such as hoarding, extreme filth, heavy pet waste or many pets, are not covered by standard pricing. We may re-quote or decline the job once we see the home.',
  },
  {
    short: 'Biohazard cleanup (bodily fluids, needles, mold remediation and similar)',
    full: 'We do not handle biohazard cleanup (bodily fluids, needles, mold remediation and similar).',
  },
  {
    short: 'Hauling away boxes, furniture, belongings, building materials or large amounts of trash',
    full: 'We do not haul away anything. This includes trash, furniture, personal belongings, construction debris and leftover building materials. Emptying your regular indoor trash bins, like the one in the kitchen, is fine. Boxes and anything that needs a truck are not.',
  },
  {
    short: 'Removing construction debris: it must be gone before our team arrives',
    full: 'Post-construction cleaning: construction debris and materials must be removed before our team arrives. We clean surfaces and dust; we do not remove or dispose of building materials.',
  },
  {
    short: 'Throwing away items left at move-out: we set them aside and let you know',
    full: 'Move-out cleaning: if items are left behind, we do not throw them away. We set them aside in one place in the home and let the client know.',
  },
] as const
