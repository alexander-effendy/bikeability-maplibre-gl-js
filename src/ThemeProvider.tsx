import { useAtom } from "jotai";
import { useEffect } from "react";
import { isDarkModeAtom } from "@/atom/GeneralAtom";

const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
  const [isDarkMode] = useAtom(isDarkModeAtom);

  useEffect(() => {
    const root = document.documentElement;

    // Remove old theme classes
    root.classList.remove("light", "dark");

    // Apply new one
    root.classList.add(isDarkMode ? "dark" : "light");

    // Also persist in localStorage
    localStorage.setItem("theme", isDarkMode ? "dark" : "light");
  }, [isDarkMode]);

  return <>{children}</>;
};

export default ThemeProvider;
