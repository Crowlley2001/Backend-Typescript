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
      .swagger-ui .topbar {
        min-height: 96px;
        padding: 12px 28px;
        display: flex;
        align-items: center;
        gap: 16px;
        background: #111827;
      }
      .swagger-ui .topbar .wrapper { display: none; }
      .swagger-ui .topbar::before {
        content: "";
        width: 72px;
        height: 72px;
        display: block;
        flex: 0 0 72px;
        border: 3px solid #a855f7;
        border-radius: 9999px;
        background: url("/profile.png") center / cover no-repeat;
      }
      .swagger-ui .topbar::after {
        content: "Daniel Estrada — API de Productos";
        color: white;
        font: 700 22px system-ui, sans-serif;
      }
      @media (max-width: 640px) {
        .swagger-ui .topbar { padding: 10px 16px; }
        .swagger-ui .topbar::before {
          width: 56px;
          height: 56px;
          flex-basis: 56px;
        }
        .swagger-ui .topbar::after { font-size: 17px; }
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
