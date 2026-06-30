import colorMarkup from '../../assets/logo.svg?raw';
import monoMarkup from '../../assets/logo-mono.svg?raw';

// Real Blendable logo, exported from Figma. `mono` is the white version for the
// gradient cover; otherwise the full-color lockup. Sized by `height` (px); width
// follows the 183:32 aspect ratio. Inlined (?raw) so it renders crisply in the
// editor and the headless Puppeteer print route with no asset load.
const ASPECT = 183 / 32;

export default function Logo({ mono = false, height = 32 }) {
  return (
    <span
      aria-label="Blendable"
      style={{ display: 'inline-block', height, width: height * ASPECT, lineHeight: 0 }}
      dangerouslySetInnerHTML={{ __html: mono ? monoMarkup : colorMarkup }}
    />
  );
}
