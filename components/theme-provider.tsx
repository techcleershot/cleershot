"use client"
import { createContext, useContext } from "react";

// Single mixed theme - no theme switching needed
interface ThemeContextType {
  theme: "mixed";
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  return (
    <ThemeContext.Provider value={{ theme: "mixed" }}>
      {children}
    </ThemeContext.Provider>
  );
}