"use client";

import { useState, useEffect } from "react";

export function ColorModeToggle() {
  console.log("Does ColorModeToggle run on the Server and Client?");
  const [colorMode, setColorMode] = useState<"light" | "dark">("light");

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    setColorMode(mediaQuery.matches ? "dark" : "light");

    if (colorMode === "dark") {
      document.body.classList.add("dark");
      document.documentElement.style.setProperty(
        "--background-color",
        "#0a0a0a",
      );
      document.documentElement.style.setProperty(
        "--foreground-color",
        "#ededed",
      );
    } else {
      document.body.classList.remove("dark");
      document.documentElement.style.setProperty(
        "--background-color",
        "#ffffff",
      );
      document.documentElement.style.setProperty(
        "--foreground-color",
        "#171717",
      );
    }
  }, [colorMode]);

  function handleClick() {
    const newColorMode = colorMode === "light" ? "dark" : "light";
    setColorMode(newColorMode);
  }
  return (
    <button
      onClick={handleClick}
      className={
        colorMode === "light"
          ? "flex bg-blue-500 rounded px-4 py-2 text-white"
          : "flex bg-gray-500 rounded px-4 py-2 text-white"
      }
    >
      {colorMode === "light" ? "Dark" : "Light"}
    </button>
  );
}
