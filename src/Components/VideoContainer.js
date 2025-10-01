import { useEffect, useState } from "react";
import { YOUTUBE_VIDEOS_API } from "../utils/Constants";
import Video from "./Video";
import { Link } from "react-router-dom";
const VideoContainer = () => {
  const [videos,setVideos]=useState([]);
  const getVideos=async ()=>{
    const data=await fetch(YOUTUBE_VIDEOS_API);
    const json=await data.json();
    setVideos(json.items);
  }
  useEffect(()=>{getVideos()},[]);
  return (
    <div className="flex flex-wrap">
      {videos.map((video)=>
      <Link to={"/watch?v="+video.id} key={video.id}><Video  info={video}/></Link>)} 
    </div>
  )
}

export default VideoContainer;