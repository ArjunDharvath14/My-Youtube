import { useDispatch } from "react-redux";
import { toggleMenu } from "../utils/appSlice";

const Header = () => {
    const dispatch=useDispatch();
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
            <input className="w-1/2 border border-gray-400 p-2 rounded-l-full" type="text"/>
            <button className="border border-gray-400  py-2 px-5 rounded-r-full bg-gray-100">🔍</button>
        </div>
        <div className="col-span-1">
            <img className="h-8" alt="user" src="https://static.vecteezy.com/system/resources/previews/005/005/788/non_2x/user-icon-in-trendy-flat-style-isolated-on-grey-background-user-symbol-for-your-web-site-design-logo-app-ui-illustration-eps10-free-vector.jpg"/>
        </div>
    </div>
  )
}

export default Header;