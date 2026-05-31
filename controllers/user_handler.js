import AllUsers from "../data/user_data.js"
import pool from "../database/db.js"

let GetAllUsers = async(req, res)=>{
    let fetchAllUsersQuery = 'SELECT * from users'
    let result = await pool.query(fetchAllUsersQuery)
    let usersData = result.rows
    console.log("total users:", result.rowCount)
    let resData = {
        message: "All user fetched successfully",
        // data: AllUsers
        data: usersData
    }
    res.status(200).json(resData)
}

let GetUserById = (req, res)=>{
    let id = req.params.id
    console.log("req.id:", id)
    // res.send("id.got")
    let filteredUser = AllUsers.find(
        (ele)=>{
            return ele.id == id
        }
    )
    let data = {
        message: `User with id ${id} fetched successfully`,
        data: filteredUser
    }
    res.json(data)
}

let CreateUser = async(req, res)=>{
    try{
        let reqData = req.body
        console.log("Create User:", reqData)
        // let id = AllUsers.length+1
        // reqData.id =id
        // save to array
        // AllUsers.push(reqData)
        // console.log("After insertion:", AllUsers)

        // save to database
        let createUserQuery = `insert into users(name, email) values($1, $2) returning *`
        let result = await pool.query(createUserQuery, [reqData.name, reqData.email])
        let allUsersRes = await pool.query('select * from users')
        let data={
        message: "User Created Successfully",
        data: allUsersRes.rows
        }
        res.status(201).json(data)
    } catch(e){
        // console.error("CreateUser error:", e)
        res.status(500).json({
            error: "failed to create user",
            // details: e.message
        })
    }
}

let UpdateUser = (req, res)=>{
    let id = req.params.id
    let reqData = req.body
    let matchedUser = AllUsers.find(
        (ele)=>ele.id == id
    )
    if(matchedUser){
        let name = reqData.name
        let email = reqData.email
        if(name){
            matchedUser.name = name
        }
        if(email){
            matchedUser.email =email
        }
        let data={
            message: "User Created Successfully",
            data: AllUsers
        }
        res.json(data)
    } else{
        res.json({
            message: `Cannot find user with id ${id}`
        })
    }
}

let DeleteUser = (req, res)=>{
    let id = req.params.id
    // Validation for bad request
    if(id < 0){
        res.status(400).json(
            {
                message: "ID is invalid"
            }
        )
        return
    }

    // finding index of provided id from AllUsers array
    let indexRelatedToId = AllUsers.findIndex(
        (ele,i)=>{
            return ele.id == id
        }
    )

    if(indexRelatedToId == -1){
        res.status(404).json(
            {
                message: `User with id ${id} not found`
            }
        )
        return
    }

    // Removing the element at found index, remove only one element at found index
    AllUsers.splice(indexRelatedToId,1)

    let data = {
        message: "User deleted successfully",
        data: AllUsers
    }
    res.status(200).json(data)
}

let SearchUser = (req, res)=>{
    let query = req.query
    let name = query.name
    let filteredData = []
    if(name){
        filteredData = AllUsers.filter(
            (ele)=>{
                return ele.name.toLowerCase().includes(name)
            }
        )
    }

    let email = query.email
    if(email){
        let temp = AllUsers.filter(
            (ele)=>{
                return ele.email.toLowerCase().includes(email)
            }
        )
        filteredData = [...temp, ...filteredData]
    }
    let data = {
        message: "User filtered successfully",
        data: filteredData
    }
    res.status(200).json(data)
}

export {GetAllUsers, GetUserById, CreateUser, UpdateUser, DeleteUser, SearchUser}