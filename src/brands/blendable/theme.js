// Blendable brand theme — the original look (purple/blue gradient, Inter,
// soft-shadow rounded cards). Layout sizes live in the templates; this controls
// brand-defining values only.
export default {
  page: { w: 1320, h: 743 },
  font: "'Inter',system-ui,-apple-system,sans-serif",

  pageBg: '#ffffff',
  pageBgAlt: '#f2f2f3',
  ink: '#0b0c10', // headings / strong text
  body: '#1d1f2a', // body copy
  accent: '#6b70de', // add-buttons, dashed borders

  headingWeight: 800,
  headingLetter: '-0.02em',

  cover: {
    gradient: 'linear-gradient(118deg,#3a5be8 0%,#6259e2 52%,#9466f2 100%)',
    fg: '#ffffff',
    subFg: 'rgba(255,255,255,.92)',
  },
  card: { bg: '#ffffff', radius: 20, shadow: '0 6px 30px rgba(15,18,40,.06)', border: 'none' },
  contactCard: { radius: 18, shadow: '0 6px 30px rgba(15,18,40,.08)', border: 'none', greyBg: '#f1f1f2' },
  total: { gradient: 'linear-gradient(110deg,#3a5be8,#7b5ce0)', fg: '#ffffff', radius: 20 },
};
