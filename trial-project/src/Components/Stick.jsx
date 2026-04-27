import { useState } from "react";

function Stick(){
    const[count,setCount] = useState(0)
    const handleclick =()=>{
        console.log("click me")

        setCount(prev => prev+1)
    

    }
    return(
        
        <div>
            <div onClick={handleclick}  className="w-20 h-80 bg-yellow-500 rounded-lg">
                {count}
            </div>
        </div>
    )
}
export default Stick;