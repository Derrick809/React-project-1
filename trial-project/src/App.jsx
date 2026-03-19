import  { useState } from 'react'
import './App.css'
import Project1 from './Components/project1'
import Square from './Components/square'
import Circle from './Components/circle'
function App() {
 
  return (
  <div>  
    <div className="flex gap-4 p-4">
      <Square/>
      <Square/>
      <Square/>
      </div>
      <div className='justify-down gap-4  flex p-4  '>
        <Circle/>
        <Circle/>
        <Circle/>
      </div>
    
  </div> 
   
  )
}

export default App;
