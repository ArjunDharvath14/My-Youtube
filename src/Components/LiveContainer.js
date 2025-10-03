import { useEffect, useState } from "react";
import ChatMessage from "./ChatMessage";
import { useDispatch, useSelector } from "react-redux";
import { addMessage } from "../utils/chatSlice";
import { GenerateRandomName, makeRandomMessage } from "../utils/Helper";

const LiveContainer = () => {
    const [liveMessage,setLiveMessage]=useState();
    const dispatch=useDispatch();
    const ChatMessages=useSelector(store=>store.chat.messages)
    useEffect(()=>{
        const i=setInterval(()=>{
            dispatch(addMessage({name:GenerateRandomName(),message:makeRandomMessage(20),}));
        },1500);
        return ()=>clearInterval(i);
        
    },[])
  return (
    <>
    <div className="ml-2 p-2 w-full h-[500px] border border-black bg-slate-100 rounded-lg overflow-y-scroll flex flex-col-reverse">
        <div>{ChatMessages.map((c,i)=><ChatMessage key={i} name={c.name} message={c.message}/>)}</div>
    </div>
    <form onSubmit={(e)=>{
        e.preventDefault();
        dispatch(addMessage({name:"Arjun",message:liveMessage}));
        setLiveMessage("");
        }} className="p-2 ml-2 border border-black w-full rounded-lg">
        <input className="w-96" type="text" value={liveMessage} onChange={(e)=>{setLiveMessage(e.target.value)}}/>
        <button className="px-1 mx-2 bg-green-100 rounded-lg">Submit</button>
    </form>
    </>
  )
}

export default LiveContainer;