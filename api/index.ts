import type { Request, Response } from 'express'
import server, { connectDB } from '../src/server.js'

export default async function handler(request: Request, response: Response) {
  try {
    await connectDB()
    return server(request, response)
  } catch (error) {
    console.error(error)
    return response.status(500).json({
      error: 'No se pudo conectar con la base de datos'
    })
  }
}
