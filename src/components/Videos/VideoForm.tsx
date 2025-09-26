import { ChangeEvent, FormEvent, useState, useEffect } from "react"
import { useNavigate, useParams } from "react-router-dom"
import { Video } from "./Video"
import * as VideoService from './VideoService.ts'
import { toast } from 'react-toastify';


interface Params {
  id: string;
}
export default function VideoForm() {
  const initialState = {
    title: "",
    description: "",
    url: "",
  };
  const navigate = useNavigate()
  const params = useParams<Params>();
  console.log(params);




  type inputChange = ChangeEvent<HTMLInputElement | HTMLTextAreaElement>

  const [video, setVideo] = useState<Video>(initialState)


  const handleInputChange = (e: inputChange) => {
    setVideo({ ...video, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!params.id) {
      await VideoService.createVideo(video)
      toast.success('New video added')
      setVideo(initialState)
      
    } else {
      await VideoService.updateVideo(params.id,video)
      toast.success('Video updated')

    }
    navigate("/")

  }

  const getVideo = async (id: string) => {
    const res = await VideoService.getVideo(id)
    const { title, description, url } = res.data;
    setVideo({ title, description, url })
  }

  useEffect(() => {
    if (params.id) getVideo(params.id)

  }, [params.id])


  return (
    <div className="row">
      <div className="col-md-4 offset-md-4">
        <div className="card">
          <div className="card-body">
            <h3>New Video</h3>

            <form onSubmit={handleSubmit}>
              <div className="form-group mb-2">

                <input
                  onChange={handleInputChange} type="text" name="title" placeholder="Write a title for this video" className="form-control" value={video.title} autoFocus />
              </div>
              <div className="form-group mb-2">

                <input
                  onChange={handleInputChange} type="url" name="url" placeholder="Write a url of the video" value={video.url} className="form-control" />
              </div>

              <div className="form-group mb-2">

                <textarea onChange={handleInputChange} name="description" placeholder="Write a description" className="form-control" value={video.description} rows={3} ></textarea>
              </div>

              <div className="form-group mb-2">
                {
                  params.id ?
                    <button className="btn btn-info" type="submit">Update video</button>
                    :
                    <button className="btn btn-primary" type="submit">Create video</button>
                }
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}

