import React, { createContext, useContext } from 'react';

export const SYSTEM_FONT_CLASS = 'cocoso-system-font';

const SystemFontContext = createContext(false);

export function SystemFontProvider({ children }: { children: React.ReactNode }) {
  return (
    <SystemFontContext.Provider value={true}>
      {children}
    </SystemFontContext.Provider>
  );
}

export const useSystemFont = () => useContext(SystemFontContext);
