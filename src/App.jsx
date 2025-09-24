import { Slider } from '@mui/material'
import './App.css'
import Logowanie1 from './logowanie1.jsx'
import Logowanie2 from './logowanie2.jsx'
import Logowanie3 from './logowanie3.jsx'
import { useState } from "react";

function App() {
  const [value, setValue] = useState(1);
  return (
    <>
      <Slider min={1} max={3} step={1} onChange={e => setValue(e.target.value)}></Slider>
    
      {value==1 ? <Logowanie1/> : "" }  
       {value==2 ? <Logowanie2/> : "" }  
       {value==3 ? <Logowanie3/> : "" }  
          </>
  )
}

export default App
