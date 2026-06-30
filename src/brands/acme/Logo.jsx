// Acme logo — a simple inline-SVG lockup (rounded-square mark with an "A" + the
// "Acme" wordmark). Same API as the Blendable logo: { mono, height }. `mono` is
// the all-white version for the gradient cover.
const ASPECT = 132 / 32;

export default function Logo({ mono = false, height = 32 }) {
  const mark = mono ? '#ffffff' : '#0f766e';
  const inner = mono ? '#0f766e' : '#ffffff'; // the "A", opposite of the mark
  const text = mono ? '#ffffff' : '#0f2e2b';
  return (
    <span
      aria-label="Acme"
      style={{ display: 'inline-block', height, width: height * ASPECT, lineHeight: 0 }}
    >
      <svg width="100%" height="100%" viewBox="0 0 132 32" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="2" width="28" height="28" rx="8" fill={mark} />
        <path d="M7.5 23 L14 9 L20.5 23" stroke={inner} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M10.6 18.4 L17.4 18.4" stroke={inner} strokeWidth="2.6" strokeLinecap="round" />
        <text x="38" y="23" fontFamily="Inter, system-ui, sans-serif" fontWeight="700" fontSize="23" letterSpacing="-0.01em" fill={text}>Acme</text>
      </svg>
    </span>
  );
}
