import dotevn from 'dotenv'
import { Pool } from 'pg'

// loading env
dotevn.config();

let pool = new Pool({
    host: process.env.POSTGRES_HOST,
    database: process.env.POSTGRES_DB,
    password: process.env.POSTGRES_PASSWORD,
    user: process.env.POSTGRES_USER,
    port: process.env.POSTGRES_PORT,
})

export default pool 