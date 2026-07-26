import server, { connectDB } from './server.js'

const port = Number(process.env.PORT) || 4000

connectDB()
  .then(() => {
    server.listen(port, () => {
      console.log(`REST API funcionando en el puerto ${port}`)
    })
  })
  .catch(error => {
    console.error('No se pudo iniciar la API:', error)
    process.exit(1)
  })
