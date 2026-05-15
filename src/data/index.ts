import { exit } from "process"
import db from "../config/db.js"




const clearDB = async () => {
    try {
        await db.sync({force: true})
        console.log('Datos eliminados Correctamente')
        exit(0)
    } catch (error){
        console.log(error)
        exit(1)
    }
}


if(process.argv[2] === '--clear') {
    clearDB()
}

