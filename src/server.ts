import express from 'express'
import cors, { type CorsOptions } from 'cors'
import morgan from 'morgan'
import swaggerSpec from './config/swagger.js'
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

server.get('/docs.json', (_request, response) => {
  response.json(swaggerSpec)
})

server.get(['/docs', '/docs/'], (_request, response) => {
  response.type('html').send(`<!doctype html>
<html lang="es">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Documentación REST API Express / TypeScript</title>
    <link
      rel="stylesheet"
      href="https://cdn.jsdelivr.net/npm/swagger-ui-dist@5/swagger-ui.css"
    />
    <style>
      body { margin: 0; background: #fafafa; }
      .swagger-ui .topbar { background: #111827; }
      .swagger-ui .topbar .download-url-wrapper { display: none; }
      .swagger-ui .topbar::after {
        content: "Daniel Estrada — API de Productos";
        color: white;
        font: 700 20px system-ui, sans-serif;
        margin-left: 24px;
      }
    </style>
  </head>
  <body>
    <div id="swagger-ui"></div>
    <script src="https://cdn.jsdelivr.net/npm/swagger-ui-dist@5/swagger-ui-bundle.js"></script>
    <script src="https://cdn.jsdelivr.net/npm/swagger-ui-dist@5/swagger-ui-standalone-preset.js"></script>
    <script>
      window.onload = () => {
        window.ui = SwaggerUIBundle({
          url: "/docs.json",
          dom_id: "#swagger-ui",
          deepLinking: true,
          presets: [
            SwaggerUIBundle.presets.apis,
            SwaggerUIStandalonePreset
          ],
          layout: "StandaloneLayout"
        });
      };
    </script>
  </body>
</html>`)
})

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
