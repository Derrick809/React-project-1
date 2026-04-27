import React, {useState} from "react";
function Square(){
    const [numb, setNumb] = useState(0)
   // const updatenumber = () =>{
    //    setNumb(prev=> prev+1)
    //}
   
    const increase =() =>{
        setNumb(prev=> prev +1)
    }

    
    const decrease=()=>{
        setNumb(prev=> prev -1)
    }
    return(
        <div className="flex justify-center items-center gap-4">
            <div onClick={increase}  className="bg-green-500 w-20 h-20  items-center justify-center p-4 ring ">+</div>
            <div onClick={decrease}  className="bg-red-500 w-20 h-20  items-center justify-center p-4 ring " >-</div>
            {numb}
        {/*  <div onClick={(event) => {setNumb(prev => prev+ 1)}}  className="bg-green-500 w-20 h-20  items-center justify-center p-4 "> {numb}
                <h2>my square</h2>
            </div> */}
        
        </div>
    )
}
export default Square;