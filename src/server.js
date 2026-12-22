import http from 'http'
import { app } from './app.js'

const PORT = process.env.NODE_DOCKER_PORT || 8080

const server = http.createServer(app)

server.listen(PORT, () => {
    console.log(`listening on ${PORT}`)
})