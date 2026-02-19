import Fastify from "fastify"
import routes from "./routes/index.js"

const PORT = process.env.PORT || 3000

const server = Fastify({ logger: true })

server.register(routes)

server.listen({ port: PORT })
