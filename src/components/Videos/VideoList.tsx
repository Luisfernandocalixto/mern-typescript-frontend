import React, { useEffect, useState } from 'react'
import { Video } from './Video.ts'
import * as VideoService from './VideoService.ts';
import VideoItem from './VideoItem.tsx';
const VideoList = () => {

    const [videos, setVideos] = useState<Video[]>([])


    const loadVideos = async () => {
        const res = await VideoService.getVideos()

        const formatedVideos = res.data.map(video => {
            return {
                ...video,
                createdAt: video.createdAt ? new Date(video.createdAt) : new Date(),
                updatedAt: video.updatedAt ? new Date(video.updatedAt) : new Date()
            }
        }).sort((a , b ) => b.createdAt.getTime() - a.createdAt.getTime())
        setVideos(formatedVideos)

    }

    useEffect(() => {
        loadVideos()

    }, [])



    return (
        <div className='isContainer row row-cols-md-3 g-4'>
            {
                videos.map((video) => {
                    return (
                        <div key={video._id} >
                            <VideoItem video={video}  loadVideos={loadVideos} />
                        </div>

                    )

                })
            }
        </div>
    )

}


export default VideoList
