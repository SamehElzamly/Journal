"use client";

import { useEffect, useState } from "react";

type Theme = {
  colors: {
    primary: string;
    secondary: string;
    background: string;
    text: string;
  };
  font: {
    family: string;
  };
  layout: string;
  darkMode: boolean;
};

export default function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme | null>(null);

  useEffect(() => {
    fetch("http://localhost:5000/api/themes/active")
      .then(res => res.json())
      .then(res => {
        const t = res.data; // 👈 مهم
        setTheme(t);

        Object.entries(t.colors).forEach(([key, value]) => {
          document.documentElement.style.setProperty(`--${key}`, String(value) );
        });

        document.documentElement.style.setProperty(
          "--font-family",
          t.font.family
        );
      });
  }, []);

  if (!theme) return null;

  return <>{children}</>;
}
