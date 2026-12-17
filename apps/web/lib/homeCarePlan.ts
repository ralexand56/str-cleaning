/** Home Care Plan, the monthly maintenance subscription (Tatiana, Dec 16 2026). */
export const HOME_CARE_PLAN = {
  name: 'Home Care Plan',
  price: '$69.99',
  href: '/services#home-care-plan',
  tasks: [
    { title: 'Dishwasher', body: 'Wash the filter, run a dishwasher cleaner' },
    { title: 'Washer', body: 'Hot cleaning cycle' },
    { title: 'Dryer', body: 'Clean the lint screen area' },
    { title: 'Bathroom exhaust vents', body: 'Vacuum and wipe' },
    { title: 'AC and furnace filters', body: 'Replace before summer and winter' },
    { title: 'Kitchen and bathroom drains', body: 'Clean and flush' },
    { title: 'Range hood grease filters', body: 'Soak and degrease' },
    { title: 'Trash cans', body: 'Wash and deodorize' },
  ],
  details: [
    'For clients who have regular cleanings with us.',
    'Same price for Airbnb and VRBO hosts.',
    'Materials and cleaning products are included.',
    'Standard air filters are included. Non-standard filters are billed separately.',
    'Refrigerator water filters are not included.',
    'We maintain, we don’t repair. If we see something that needs a repair, we send you a photo.',
  ],
} as const
