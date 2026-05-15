import AllUsers from "../data/user_data.js"

let GetAllUsers = (req, res)=>{
    let resData = {
        message: "All user fetched successfully",
        data: AllUsers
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

let CreateUser = (req, res)=>{}

let UpdataUser = (req, res)=>{}

let DeleteUser = (req, res)=>{}

export {GetAllUsers, GetUserById, CreateUser, UpdataUser, DeleteUser}