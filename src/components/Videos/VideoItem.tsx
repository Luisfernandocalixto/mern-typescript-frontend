import { Video } from "./Video.ts";
import ReactPlayer from "react-player";
import './VideoItem.css'
import { useNavigate } from "react-router-dom";
import * as videoService from '../Videos/VideoService.ts';
import { toast } from 'react-toastify';


interface Props {
    video: Video,
    loadVideos: () => void;
}



const VideoItem = ({ video , loadVideos}: Props) => {
    const navigate = useNavigate();
    
    const handleDelete = async (id: string) => {
        await videoService.deleteVideo(id);
        loadVideos();
        toast.success('Video deleted suscessfully')
    }


    return (
        <div className="col">
            <div className="card video-card"  >
                <div className="d-flex justify-content-between">
                    <div className="isPadding">
                        <h1 className="card-title" onClick={() => navigate(`/update/${video._id}`)} >{video.title}</h1>
                    </div>
                    <div className="isPadding">
                        <span className="text-danger" onClick={() => { video._id && handleDelete(video._id) }
                        }>X</span>
                    </div>

                </div>
                <p className="card-text">{video.description}</p>
                <div className="object-fit-cover border rounded overflow-x-hidden">
                    <ReactPlayer src={video.url} className="object-fit-cover object-fit-sm-contain w-auto" />

                </div>

            </div>
        </div>
    );
}

export default VideoItem;
