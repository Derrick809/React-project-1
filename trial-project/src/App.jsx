// import  { useState } from 'react'
import './App.css'
// import {Route, Routes} from "react-router-dom"
// //import Project1 from './Components/project1'
//import Square from './Components/square'
//import Circle from './Components/circle'
// //import Rectangle from './Components/Rectangle'
// //import Next from './Components/next'
// //import Nexthero from './Components/Nexthero'
import Stick from "./Components/Stick"
import Navbar from './Components/Navbar'
import {Menu, Plus, Bell, Home, History} from "lucide-react" 
import Searchbox from './Components/Navbar'
// function App() {
//   const name = "ama"
 
//   return (
//   <div className=' p-4 ring'> 
//   {/*<Next/>*/}
//    {/*<Nexthero/>*/}

  
 
    
    
//   {/*<div className='p-8 m-4'>
//      <div>

     
//         <a href="/Circle" className='p-4 ring  '>Circle</a>
//       <a href="/Square" className='p-4 ring'>Square</a>
//       </div>
      
// </div>*/}
//     <div className="flex gap-4 p-4">
//       <div>
//        <Square/>
//       </div>
//       {/*usage of ternary operators for logics */}
//      {/* <div>
//         <p>
//           {
//             name == "ama" ? 
//             <p><Circle/></p>
//             : 
//             <p><Square/></p>
//           }
//         </p>
//       </div>*/}
//      {/* <div>
//         { 
//           <Square/> &&
//           <Circle/>
//         }
//       </div>*/}
//       </div>
//       {/*<div className='display-flex p-4 bg-teal-600 w-100 m-2 rounded-full'>
//         <Project1 name="just-derry" color="red"/>
//       </div>*/}
//       {/*<div className='display-flex bg-blue-700 w-100 h-15 rounded-full p-4 m-2' >
//          <Project1 name="Facebook" text="login"/>
//       </div>*/}
//       {/*<div className=' bg-violet-600 m-4 p-4 flex'>
//         < Rectangle/>
//         < Rectangle/>
//       </div>*/}
//      {/* <Routes>
//         <Route path="/Circle" element={<Circle/>} />
//         <Route path="/Square" element={<Square/>}/>
//       </Routes>*/}
    
//   </div> 
   
//   )
// }

// export default App;

export default function App(){
  return (
    <div className='flex items-center justify-between p-4 bg-gray-100 shadow-md'>
      <div className='flex items-center'>
        <Menu className='mr-4 cursor-pointer'/>
        <div className='flex items-center mr-4'>
          <Home className='mr-1'/>
          <p>Home</p>
        </div>
      </div>
      <Navbar />
      <div className='flex items-center'>
         <Plus className='mr-4 cursor-pointer'/>
         <p className='mr-1'>create</p>
        <Bell className='mr-4 cursor-pointer'/>

        <History className='cursor-pointer'/>
         <div className="bg-yellow-600 w-10 h-10 rounded-full justify-items-center">
                m
            </div>
      </div>
    </div>
  )
}

