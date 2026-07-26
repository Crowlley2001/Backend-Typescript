import express from 'express'
import cors, { type CorsOptions } from 'cors'
import morgan from 'morgan'
import swaggerUi from 'swagger-ui-express'
import swaggerSpec, { swaggerUiOptions } from './config/swagger.js'
import router from './router.js'
import db from './config/db.js'

let databaseReady = false

export async function connectDB() {
  if (databaseReady) return

  await db.authenticate()
  await db.sync()
  databaseReady = true
}

const server = express()

const allowedOrigins = [
  'http://localhost:5173',
  'https://frontend-typescript-five.vercel.app',
  ...(process.env.FRONTEND_URL ?? '')
    .split(',')
    .map(origin => origin.trim())
    .filter(Boolean)
]

const corsOptions: CorsOptions = {
  origin(origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true)
      return
    }

    callback(new Error(`Origen no permitido por CORS: ${origin}`))
  }
}

server.use(cors(corsOptions))
server.use(express.json())
server.use(morgan('dev'))

server.get('/api/health', async (_request, response, next) => {
  try {
    await connectDB()
    response.json({ status: 'ok' })
  } catch (error) {
    next(error)
  }
})

server.use('/api', async (_request, _response, next) => {
  try {
    await connectDB()
    next()
  } catch (error) {
    next(error)
  }
})

server.use('/api/products', router)
server.use(express.static('public'))

// Swagger UI uses relative asset URLs. The trailing slash makes the browser
// resolve them under /docs/ instead of the site root.
server.get('/docs', (request, response, next) => {
  if (request.path === '/docs') {
    response.redirect(308, '/docs/')
    return
  }

  next()
})
server.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec, swaggerUiOptions))

server.use((
  error: unknown,
  _request: express.Request,
  response: express.Response,
  _next: express.NextFunction
) => {
  console.error(error)
  response.status(500).json({
    error: process.env.NODE_ENV === 'production'
      ? 'No se pudo completar la solicitud'
      : error instanceof Error
        ? error.message
        : 'Error interno del servidor'
  })
})

export default server
