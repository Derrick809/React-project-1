import { Search } from "lucide-react"

export default function Navbar(){
    return(
        <div className="relative">
             <input type="text" placeholder="search here" className="border-2 border-gray-300 rounded-md p-2 pl-10 w-80"/>
             <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"/>
        </div>
    )
}