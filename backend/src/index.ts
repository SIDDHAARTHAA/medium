import { Hono } from 'hono'

const app = new Hono()

app.get('/', (c) => {
  return c.text('Hello Hono!')
})

//signup
app.post('/api/v1/signup', (c) => {
  return c.text("signup route touched")
})

//signin route
app.post('/api/v1/signin', (c) => {
  return c.text("signin route touched")
})

//create post
app.post('/api/v1/blog', (c) => {
  return c.text("blog route touched")
})
  
//update
app.put('/api/v1/blog', (c) => {
  return c.text("put blog route touched")
})

app.get('/api/v1/blog/:id', (c) => {
  const id = c.req.param("id")
  return c.text("get blogs")
})


export default app
