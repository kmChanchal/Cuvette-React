import React, { useContext } from 'react'
import { ThemeContext } from '../context/themecontext';

function Togglebutton() {
    const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <div>
     <label htmlFor='toggleBtn'>Check for dark mode</label>
      <input type="checkbox" name=' ' id="toggleBtn" onChange={toggleTheme} checked={theme === "dark"} />
    </div>
  )
}

export default Togglebutton
