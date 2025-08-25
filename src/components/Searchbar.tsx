import { SearchIcon } from "lucide-react"

function Searchbar(){
    return (
        <div className="sm:flex items-center gap-2 ring-1 ring-gray-200 px-2 py-1 rounded-md shadow-sm hidden">
            <SearchIcon className=" h-4 w-4 text-gray-500"/>
            <input type="search" placeholder="Search..." className=" outline-0 text-sm" />
        </div>
    )
}

export default Searchbar
