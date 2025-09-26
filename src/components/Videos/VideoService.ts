import axios from 'axios'
import { Video } from './Video'
//  url provided data  example 'http://localhost:4000';
const API = '';

export const getVideos = async () => {
    return await axios.get<Video[]>(`${API}/videos`)
}

export const getVideo = async (id:string) => {
    return await axios.get<Video>(`${API}/videos/${id}`)
}

export const createVideo = async (video:Video) => {
    return await axios.post(`${API}/videos`, video)
}

export const updateVideo = async (id:string, video:Video) => {
    return await axios.put(`${API}/videos/${id}`, video)
}
export const deleteVideo = async (id:string) => {
    return await axios.delete(`${API}/videos/${id}`)
}
