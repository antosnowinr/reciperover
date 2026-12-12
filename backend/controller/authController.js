import jwt from 'jsonwebtoken'
import bcrypt from 'bcryptjs'
import User from "../models/User.js"

const passUser = u=> ({id: u.id, name: u.name, email:u.email, role: u.role})
const issueToken = u=> jwt.sign({sub: u.id}, 'secret', {algorithm:'HS256', expiresIn:'2h'})
export async function register(req, res) {
    const { name, email, password } = req.body
    try {
        const user = await User.create({ name: name, email: email, password: await bcrypt.hash(password, 12) })
        return res.status(201).json({token: issueToken(user), user: passUser(user)})
    }catch(err){
        console.error(err)
    }

}

export async function login(req, res){
    const {email, password} = req.body
    const user = await User.findOne({email: email}).select('+password')
    if(!user || !await bcrypt.compare(password, user.password)){
        return res.status(401).json({error:'Incorrect email or password'})
    }
    return res.json({token: issueToken(user), user: passUser(user)})
}