import { createApp } from "./app"

const server = createApp()

const port = process.env.port

server.listen(port, () => {
    console.log(`Server on port ${port}`)
})