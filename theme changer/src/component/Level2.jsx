import React,{useContext} from 'react'
import { ThemeContext } from '../context/themecontext';
import Togglebutton from './togglebutton';


function Level2() {
    const themeContext=useContext(ThemeContext);
    console.log('LEVEL 2 THEME IS:',themeContext.theme);

  return (
    <div>
    <Togglebutton />
      Level 2 Component
    </div>
  )
}

export default Level2
