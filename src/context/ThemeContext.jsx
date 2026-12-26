
// 81. Custom Hooks Part 2:
// Step 1: Create Context (ThemeContext)
import { createContext, useState } from "react";
export const ThemeContext = createContext();

// Step 2: Create Provider (ThemeContext)/ 
// Step 3: Consume Context (ThemeContext)

const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState("Light");

  const toggleTheme = () => {
    setTheme((t) => (t === "Light" ? "Dark" : "Light"));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export default ThemeProvider;
