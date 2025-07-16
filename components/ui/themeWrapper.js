// components/ThemeWrapper.jsx
"use client";

import { useEffect } from "react";
import { useSelector } from "react-redux";
import { selectActiveTheme } from "@/redux/selectors/uiSelectors";

export default function ThemeWrapper({ children }) {
  const activeTheme = useSelector(selectActiveTheme);

  useEffect(() => {
    // Apply the theme class to the document element
    document.documentElement.classList.remove("light", "dark");
    document.documentElement.classList.add(activeTheme);

    // Optional: Save to localStorage for persistence
    //localStorage.setItem("theme", activeTheme);
  }, [activeTheme]);

  return <>{children}</>;
}
