import { serve } from "@hono/node-server";
import { Hono } from "hono";
import {v4 as uuidv4} from "uuid";
import { streamText } from "hono/streaming";

type Video = {
  id: string
  videoName: string
  channelName: string
  duration: number
}

const app = new Hono()

let videos:Video[] = []

app.get('/',(c)=>{
  return c.html('<h1>Random Saturday!!</h1>')
})

app.post('/video',async (c)=>{
  const {videoName, channelName, duration} = await c.req.json()
  const newVideo = {
    id:uuidv4(),
    videoName,
    channelName,
    duration
  }
  videos.push(newVideo)
  return c.json(newVideo)
})

//read all data
app.get('/videos',(c)=>{
  return streamText(c, async(stream)=>{
    for (const video of videos){
      await stream.writeln(JSON.stringify(video))
      await stream.sleep(1000)
    }
  })
})

app.get('/video/:id',(c)=>{
  const {id} = c.req.param()
  const video = videos.find((video)=>video.id === id)
  if(!video){
    return c.json({message:'no video'}, 404)
  }
  return c.json(video)
})

app.put('/video/:id',async (c)=>{
  const {id} = c.req.param()
  const index = videos.findIndex((video)=>video.id === id)
  if(index === -1){
    return c.json({message:"Video not found"},404)
  }
  const body = await c.req.json<Video>()
  const {videoName, channelName, duration} = body
  videos[index] = {...videos[index],videoName,channelName,duration}
  return c.json(videos[index])
})

//delete by id

app.delete('/video/:id',async(c)=>{
  const {id} = c.req.param()
  videos = videos.filter((video)=>video.id !== id)
  return c.json({message:"Video Deleted"})
})

//delete all
app.delete('/videos',(c)=>{
  videos = []
  return c.json({message:"All videos deleted"})
})

// this line to 
// app.fire

serve(app)