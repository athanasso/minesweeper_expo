import { THEMES, THEME_ORDER, type GameTheme, type ThemeId } from '@/constants/themes';
import React, { createContext, useCallback, useContext, useState } from 'react';

interface ThemeContextValue {
  theme: GameTheme;
  themeId: ThemeId;
  setTheme: (id: ThemeId) => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  theme: THEMES.win95,
  themeId: 'win95',
  setTheme: () => {},
});

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [themeId, setThemeId] = useState<ThemeId>('win95');

  const setTheme = useCallback((id: ThemeId) => {
    setThemeId(id);
  }, []);

  return (
    <ThemeContext.Provider value={{ theme: THEMES[themeId], themeId, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}

export { THEMES, THEME_ORDER };

