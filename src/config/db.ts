import { Sequelize } from 'sequelize-typescript'
import dotenv from 'dotenv'
import pg from 'pg'
import Product from '../models/Product.model.js'

dotenv.config()

if (!process.env.DATABASE_URL) {
  throw new Error('La variable DATABASE_URL no está configurada')
}

const isProduction = process.env.NODE_ENV === 'production'

const db = new Sequelize(process.env.DATABASE_URL, {
  models: [Product],
  dialect: 'postgres',
  dialectModule: pg,
  logging: false,
  dialectOptions: isProduction
    ? {
        ssl: {
          require: true,
          rejectUnauthorized: false
        }
      }
    : undefined,
  pool: {
    max: isProduction ? 1 : 5,
    min: 0,
    acquire: 10000,
    idle: 5000
  }
})

export default db
