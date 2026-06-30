// Brand-theme-driven style builders shared by all page templates. Layout numbers
// (sizes, spacing, positions) live in the templates; brand-defining values
// (colors, gradients, font, card treatment, heading weight) come from the theme.

export const lightWrap = (t, grey) => ({
  width: t.page.w,
  height: t.page.h,
  background: grey ? t.pageBgAlt : t.pageBg,
  position: 'relative',
  padding: '64px 72px',
  fontFamily: t.font,
  color: '#111219',
});

export const headingStyle = (t) => ({
  fontSize: 52,
  fontWeight: t.headingWeight,
  letterSpacing: t.headingLetter,
  color: t.ink,
  lineHeight: 1.05,
});

export const bodyStyle = (t) => ({
  fontSize: 17,
  lineHeight: 1.58,
  color: t.body,
  fontWeight: 400,
});
