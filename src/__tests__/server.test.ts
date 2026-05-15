import { jest } from '@jest/globals'
import { connectDB} from "../server.js"
import db from '../config/db.js'



jest.mock('../config/db.js')
describe('connectDB',() => {
    it('should handle database connetion error', async () => {
       jest.spyOn(db, 'authenticate').mockRejectedValueOnce(new Error('Hubo un error al conectar a la BD'))
       const consoleSpy = jest.spyOn(console, 'log')
       await connectDB()
       expect(consoleSpy).toHaveBeenCalledWith(
        expect.stringContaining('Hubo un error al conectar a la BD')
       )
    })
})