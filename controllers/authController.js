import { generateToken } from "../utils/token-generator.js";
import { getAllUsers } from "../models/usersModel.js";

const default_user = {
    email: "test@gmail.com",
    password:"123456"
}

export async function login(req, res) {
    const {email, password} = req.body
    const user = {id:1, email}
    // const users = await getAllUsers()
    // const userFound = users.find(user => user.email === email && user.password === password)


    if(default_user.email == email && default_user.password == password) {
       const token = generateToken(user)
       res.json({token})
    } else {
        res.sendStatus(401)
    }
}