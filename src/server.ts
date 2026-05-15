import express from "express"
import colors from 'colors'
import cors, {CorsOptions} from 'cors'
import morgan from 'morgan'
import swaggerUi from 'swagger-ui-express'
import swaggerSpec from "./config/swagger.js"
import router from "./router.js"
import db from './config/db.js'
import { swaggerUiOptions } from "./config/swagger.js"


export async function connectDB () {
    try{
        await db.authenticate()
        await db.sync()
         // console.log(colors.magenta('Conexion exitosa a la BD'))
    } catch (error) {
        // console.log(error)
        console.log(colors.bgRed.white('Hubo un error al conectar a la BD'))
    }
}
connectDB()

const server = express()

const corsOptions : CorsOptions = {
  origin : function(origin, callback){
    if(origin === process.env.FRONTEND_URL){
        callback(null, true)
    }else{
        callback(new Error('Error de CORS'))
    }
  }
}
server.use(cors(corsOptions))

server.use(express.json())

server.use(morgan('dev'))

server.use('/api/products',router)

server.use(express.static('public'))

server.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec, swaggerUiOptions))

export default server
