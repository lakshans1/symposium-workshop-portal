import { useContext } from "react";
import ThemeContext from "../context/ThemeContext";

function ThemedComponent() {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <div className={`theme-box ${theme}`}>
      <h4>Current Theme: {theme}</h4>

      <button onClick={toggleTheme}>
        Toggle Theme
      </button>
    </div>
  );
}

export default ThemedComponent;