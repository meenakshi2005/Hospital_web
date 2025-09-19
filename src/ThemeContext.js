// ThemeContext.js
import React, { createContext, useState } from 'react';
import { LightTheme } from '../src/Colors';

export const ThemeContext = createContext({
  theme: LightTheme,
  setTheme: () => {},
});

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState(LightTheme); // default theme

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};
