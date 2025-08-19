import express from 'express'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import db from '../db.js'

const router = express.Router()



//register a new user endpoint /auth/register
router.post('/register', (req, res)=>{
    const {username, password} = req.body
    //save username and an irreverssibly encrypted password

    //encrypt the password
    const hashPassword = bcrypt.hashSync(password, 8)
    // console.log(username,"\n", hashPassword)


    //block that saves user and hashed password to the db
        const insertUser = `INSERT INTO user (username, password) VALUES(?, ?)`

        db.query(insertUser, [username, hashPassword ], (err, result)=>{
            if (err) {
                console.error(err)
                return res.sendStatus(500)
            }
        
        const userId = result.insertId

    //now that we have loggedin a user we add their first todo
    const defaultTodo = `hello :) add your first todo!`
    const insertTodo = `INSERT INTO todos (user_id, task) VALUES(?, ?)`
    db.query( insertTodo, [userId, defaultTodo], (err2)=>{
        if(err2){
            console.error(err2)
            return res.sendStatus(500)
        }
    

    //create a token
    const token = jwt.sign( {id: userId}, process.env.JWT_SECRET, {expiresIn: '24h'} )
    res.json({token})
        })
    })
    //SIDE NOTE: Make sure you send only one status code per request
})

router.post('/login', (req, res)=>{
    //using the deterministic property of encryption algorithms, when a user enters their login password, we encrypt and compare with the password that is being stored in the database since it is not feasible to decrypt these passwords
    //if the comparison matches then we know it is the same password that was entered when the user created the account
    const {username, password} = req.body

        
        const getUser = db.prepare(`SELECT * FROM user WHERE username = ?`)
        db.query(getUser, [username, password], (err, result)=>{
            if(err){
                console.error(err)
                return res.sendStatus(500)
            }

            const user = result[0]

            if(!user){return res.status(404).send({message:"User not found"}) }

        const passwordIsValid = bcrypt.compareSync(password, result.password)

        if(!passwordIsValid){
            return res.status(401).send({message:"Ivalid Password"})
        }

        res.send("succesfully logged in")
        // const token = jwt.sign({id: user.id}, process.env.JWT_SECRET, {expiresIn:'24h'})
        // res.json({token})

        })





})

export default router

