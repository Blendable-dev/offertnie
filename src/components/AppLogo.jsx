// The tool's own name shown in the app chrome (library + editor top bar).
// This is the product name "Offertnie" — distinct from the per-proposal brand
// logos (Blendable/Acme), which render on the proposal pages themselves.
export default function AppLogo({ size = 18 }) {
  return (
    <span style={{ fontWeight: 700, fontSize: size, letterSpacing: '-0.02em', whiteSpace: 'nowrap', lineHeight: 1 }}>
      <span style={{ color: '#f5f6ff' }}>Offert</span>
      <span style={{ color: '#8b8ff5' }}>nie</span>
    </span>
  );
}
