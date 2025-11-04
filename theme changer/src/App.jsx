import { useContext } from 'react'
import Level1 from './component/Level1'
import Togglebutton from './component/togglebutton'
import { ThemeContext } from './context/themecontext'
import './App.css'

function App() {
  const { theme, toggleTheme } = useContext(ThemeContext);
  console.log('CURRENT THEME IS:', theme);

  return (
    <>
      <div className="body">
        <div className={theme=='dark'?'dark-mode body':'light-mode body'}>
          <Togglebutton />
          App Component
          <Level1 />
          <button onClick={toggleTheme}>Toggle Theme</button>
        </div>
      </div>
    </>
  )
}

export default App
