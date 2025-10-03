import { useDispatch, useSelector } from "react-redux";
import { toggleMenu } from "../utils/appSlice";
import { useEffect, useState } from "react";
import { YOUTUBE_SEARCH_API } from "../utils/Constants";
import { cacheResults } from "../utils/searchSlice";

const Header = () => {
    const [searchQuery,setSearchQuery]=useState("");
    const [suggestions,setsuggestions]=useState([]);
    const [showSuggestions,setshowSuggestion]=useState(false);
    const dispatch=useDispatch();
    const searchCache=useSelector(store=>store.search);
    useEffect(()=>{
        const Timer=setTimeout(()=>{
            if(searchCache[searchQuery]){setsuggestions(searchCache[searchQuery]);}
            else{getSearchSuggestion()}},200); 
        return ()=>{
            clearTimeout(Timer);
        }  
    },[searchQuery]);
    const getSearchSuggestion= async ()=>{
        const data= await fetch(YOUTUBE_SEARCH_API+searchQuery);
        const json= await data.json();
        setsuggestions(json[1]);
        dispatch(cacheResults({[searchQuery]:json[1],}));
    }

    const ToggleisMenu=()=>{
         dispatch(toggleMenu());
    }
  return (
    <div className="grid grid-flow-col p-2 m-2 shadow-lg">
        <div className="flex col-span-1">
            <img onClick={()=>ToggleisMenu()} className="h-12 cursor-pointer" alt="menu-logo" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ0evWy6vmua96UkF8RqHQv-SoBcuu3V9fwZw&s" />
            <img className="h-12 mx-2" alt="Youtube-logo" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSpvwEo-XJddctNcdjGoHxIbwYl6UKM6u0TWA&s"/>
        </div>
        <div className="col-span-10 mx-10">
            <div>
                <input value={searchQuery} onChange={(e)=>setSearchQuery(e.target.value)} onFocus={()=>setshowSuggestion(true)} onBlur={()=>setshowSuggestion(false)} className=" px-5 w-1/2 border border-gray-400 p-2 rounded-l-full" type="text"/>
             <button className="border border-gray-400  py-2 px-5 rounded-r-full bg-gray-100">🔍</button>
            </div>
            {showSuggestions &&(<div className="fixed py-2 px-3 bg-white rounded-lg w-[37rem] shadow-lg">
                <ul>
                    {suggestions.map(s=><li key={s} className=" py-2 px-2 shadow-sm hover:bg-gray-100">🔍{s}</li>)}
                    


                </ul>
            </div>)}
           
        </div>
        <div className="col-span-1">
            <img className="h-8" alt="user" src="https://static.vecteezy.com/system/resources/previews/005/005/788/non_2x/user-icon-in-trendy-flat-style-isolated-on-grey-background-user-symbol-for-your-web-site-design-logo-app-ui-illustration-eps10-free-vector.jpg"/>
        </div>
    </div>
  )
}

export default Header;