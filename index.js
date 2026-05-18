import express from 'express'
import dotenv from 'dotenv'
import { CreateUser, DeleteUser, GetAllUsers, GetUserById, SearchUser, UpdataUser } from './controllers/user_handler.js'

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
    (req, res)=>{
        console.log("My first api initial route called")
        res.send("Welcome to my node js api")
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
app.put("/users/:id", UpdataUser)
app.delete("/users/:id", DeleteUser)
app.get("/user/search", SearchUser)

// server start and listen
app.listen(
    PORT,
    ()=>{
        console.log("Server has started listening on port " + PORT)
    }
)