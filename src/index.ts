import { serve } from '@hono/node-server'
import { Hono } from 'hono'
import { getTodosByUserId } from './db/queries.js'
import type { UUID } from 'crypto'

const app = new Hono()

app.get('/todos', async (c) => {
  const userId = c.req.query('userId')

  if(!userId){
    return c.json({message:'No id provided'}, 404)
  }

  try{
    const todos = await getTodosByUserId(userId as UUID)
    return c.json(todos,200)
  }catch(error){
    console.log(error)
    return c.json({message:'Internal Server Error'},500)
  }
})

serve({
  fetch: app.fetch,
  port: 3000
}, (info) => {
  console.log(`Server is running on http://localhost:${info.port}`)
})
