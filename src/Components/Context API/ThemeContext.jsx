import React, { createContext, useState } from "react";

export const ThemeContext = createContext();

function ThemeProvider({ children }) {
  const [theme, setTheme] = useState("light");

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <div
        className={
          theme === "light"
            ? "bg-white text-black min-h-screen"
            : "bg-gray-900 text-white min-h-screen"
        }
      >
        {children}
      </div>
    </ThemeContext.Provider>
  );
}

export default ThemeProvider;