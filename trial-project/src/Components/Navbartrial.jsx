export default function Navbar (){
    return(
    <div className="flex justify-between">
        <img src="../assets/react.svg" 
        alt="logo"
        width={50}/>
        <ul className=" flex justify-between gap-5 ">
            <li className="border-3">Home</li>
            <li className="border-3">contact</li>
            <li className="border-3">About</li>
        </ul>
        
    </div>
    )
}