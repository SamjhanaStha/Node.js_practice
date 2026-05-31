import express from 'express'
import dotenv from 'dotenv'
import pool, { CreateUserTable } from './database/db.js'
import { CreateUser, DeleteUser, GetAllUsers, GetUserById, SearchUser, UpdateUser } from './controllers/user_handler.js'

// loading .env
dotenv.config()

// using express
let app = express()

// create middleware to convert the request data to json
app.use(express.json())

// getting port from env
let PORT = process.env.PORT || 8080

// creating route
app.get(
    "/",
    async (req, res)=>{
        // console.log("My first api initial route called")
        // res.send("Welcome to my node js api")
        try{
            let result = await pool.query
            ("SELECT * FROM users")
            res.json(
                {
                    message: "all users fetched successfully",
                    data: result.rows
                }
            )
        }
        catch(e){  
            console.log("database connection error:", e)
            res.json({
                error: "error in fetched users"
            })

        }
    }
)
 
app.post(
    "/create-user-table",
    async (req, res)=>{
        await CreateUserTable()
        res.json({
            message: "user table created successfully"
        })
    }
)

// route for getting all users
// app.get("/users",
//     (req, res)=>{
//         res.send("all users fetched successfully")
//     }
// )

// app.post(
//     "/users",
//     (req, res)=>{
//         let reqData = req.body
//         let resData = {
//             message : "user created successfully",
//             data: reqData,
//         }
//         res.json(resData)
//     }
// )

app.get("/users", GetAllUsers)
app.get("/users/:id", GetUserById)
app.post("/users", CreateUser)
app.put("/users/:id", UpdateUser)
app.delete("/users/:id", DeleteUser)
app.get("/user/search", SearchUser)

// server start and listen
app.listen(
    PORT,
    ()=>{
        console.log("Server has started listening on port " + PORT)
    }
)