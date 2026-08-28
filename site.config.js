// copy library: C:\Users\Jay\.claude\site-kit\copy\electrical.js
module.exports = {
  name: 'AY Electrical',
  trade: 'electrical',

  /* 'demo' allows placeholders and a 4 MB payload.
     'client' forbids placeholders, forbids base64 video, and drops the budget to 2 MB. */
  mode: 'demo',

  /* Electrical is the technical direction: cool slate ground, hairline borders,
     almost no shadow, small radii. Reads precise and regulated. */
  direction: 'technical',

  title: 'AY Electrical | Electrical Contractors in Leeds',
  description: 'Commercial and domestic electrical contractors in Leeds. Lighting, EV charge points, fire alarms, consumer units, rewires, testing and fault finding.',

  /* The logo is monochrome white on graphite, so it carries no brand colour of
     its own. Structural colour is a deep electric blue that takes white button
     text at 5.4:1; the highlight is amber, which is the colour of the light in
     every one of the supplied photographs. Both checked against white:
     brand-dp 8.3:1, brand2-dk 4.9:1. */
  palette: {
    brand: '#1E6FA6', 'brand-rgb': '30,111,166',
    'brand-lt': '#4FA3D8',
    'brand-dp': '#155376',
    brand2: '#E9A319', 'brand2-rgb': '233,163,25',
    'brand2-lt': '#FFC24F',
    'brand2-dk': '#996800',
    'on-brand2': '#1A1204',
  },

  /* A claim here is a statement that the client supplied evidence.
     NOTHING has been evidenced yet - no insurance, no competent person scheme,
     no guarantee, no years trading. Leave this empty until Aaron sends the
     certificates, and check.js keeps blocking the claim words. */
  claims: {},

  /* Every fact below, with where it came from. No Facebook page was supplied,
     so nothing has been harvested. */
  facts: {
    OWNER: { value: 'Aaron York', source: 'Jay brief', seen: '2026-08-28' },
    TOWN: { value: 'Leeds', source: 'Jay brief', seen: '2026-08-28',
            note: 'The base only. The list of surrounding towns actually covered is still outstanding, so the areas band and the footer keep their placeholder - do not guess at Wakefield, Bradford, Harrogate and the rest.' },
    PHONE: { value: '07504 618944', source: 'Jay brief, corroborated by the van livery in about-big.jpeg', seen: '2026-08-28' },
    DOMAIN: { value: 'ay-electrical.co.uk', source: 'van livery in about-big.jpeg', seen: '2026-08-28',
              note: 'DOES NOT RESOLVE - DNS lookup fails, so the van image is a mockup render. Do not publish an @ay-electrical.co.uk email until the domain is actually registered.' },
  },

  tokens: {
    BUSINESS: 'AY Electrical',
    BUSINESS_SHORT: 'AY',
    OWNER: 'Aaron York',
    TOWN: 'Leeds',
    PHONE: '07504 618944',
    PHONE_TEL: '07504618944',
    PHONE_WA: '447504618944',
  },
};
