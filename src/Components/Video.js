const Video = ({info}) => {
    const {snippet,statistics}=info;
    const {channelTitle,thumbnails,title}=snippet;
  return (
    <div className="p-2 m-2 max-w-60 shadow-lg">
        <img className="rounded-lg" alt="video-photo" src={thumbnails.medium.url}/>
        <ul>
            <li className="font-bold">{title} </li>
            <li>{channelTitle}</li>
            <li>{statistics.viewCount} views</li>
        </ul>
    </div>
  )
}

export default Video;