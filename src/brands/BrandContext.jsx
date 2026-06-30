import { createContext, useContext } from 'react';

// Carries the active brand ({ id, name, theme, Logo, defaults, templates }) down
// to the page templates. Editor/Print views wrap their canvas in a provider for
// the proposal's brand; templates read it via useBrand().
const BrandContext = createContext(null);

export function BrandProvider({ brand, children }) {
  return <BrandContext.Provider value={brand}>{children}</BrandContext.Provider>;
}

export function useBrand() {
  const brand = useContext(BrandContext);
  if (!brand) throw new Error('useBrand() must be used inside a <BrandProvider>.');
  return brand;
}
