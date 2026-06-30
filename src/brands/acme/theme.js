// Acme brand theme — a generic corporate look: teal gradient, flatter cards with
// a hairline border (no shadow), slightly tighter heading weight. Demonstrates
// how a second brand differs from Blendable using the same shared templates.
export default {
  page: { w: 1320, h: 743 },
  font: "'Inter',system-ui,-apple-system,sans-serif",

  pageBg: '#ffffff',
  pageBgAlt: '#f1f5f4',
  ink: '#0f2e2b',
  body: '#243230',
  accent: '#0f766e',

  headingWeight: 700,
  headingLetter: '-0.01em',

  cover: {
    gradient: 'linear-gradient(118deg,#0ea5a4 0%,#0f766e 55%,#115e59 100%)',
    fg: '#ffffff',
    subFg: 'rgba(255,255,255,.9)',
  },
  card: { bg: '#ffffff', radius: 12, shadow: 'none', border: '1px solid #e2eceb' },
  contactCard: { radius: 12, shadow: 'none', border: '1px solid #e2eceb', greyBg: '#eaf2f1' },
  total: { gradient: 'linear-gradient(110deg,#0ea5a4,#0f766e)', fg: '#ffffff', radius: 12 },
};
