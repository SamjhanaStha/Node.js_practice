import dotenv from 'dotenv'
import { Pool } from 'pg'

// loading env
dotenv.config();

let pool = new Pool({
    host: process.env.POSTGRES_HOST,
    database: process.env.POSTGRES_DB,
    password: process.env.POSTGRES_PASSWORD,
    user: process.env.POSTGRES_USER,
    port: process.env.POSTGRES_PORT,
})

let CreateUserTable = async()=>{
    try{
        let result = await pool.query(`
            CREATE TABLE IF NOT EXISTS users (
                id SERIAL PRIMARY KEY,
                name VARCHAR(255),
                email VARCHAR(255)
            )
        `)
        if(result){
            console.log("user table created successfully")
        }
    } catch (error) {
        console.error('Error while creating user table:', error)
    }
}

// if user table is not created when the application starts then create by above function then call the function 
 CreateUserTable()

export default pool 
export { CreateUserTable }