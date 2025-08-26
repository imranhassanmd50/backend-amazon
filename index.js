// import express from 'express'
// import fs from 'fs'
require('dotenv').config()
const express = require('express')
const fs = require('fs');
const server = express();
const cors = require('cors');
const path = require('path');
const mongoose = require('mongoose')
const jwt = require('jsonwebtoken');
const publicKey = fs.readFileSync(path.resolve(__dirname, './public.key'), 'utf-8')

// getting-started.js

main().catch(err => console.log(err));

async function main() {
  await mongoose.connect(process.env.MONGO_URL);
    console.log('database conncected');
}




const productRouter = require('./routes/product')
const userRouter = require('./routes/user')
const authRouter = require('./routes/auth')


console.log(process.env.DB_PASSWORD);
// body-parser
const auth = (req,res,next)=>{
  try {
    const token = req.get('Authorization').split('Bearer ')[1];
    var decoded = jwt.verify(token, publicKey);
    if(decoded.email){
      next()
    } else{
      res.sendStatus(401)
    }
  } catch (error) {
    res.sendStatus(401)
  }
}
server.use(cors());
server.use(express.json())
server.use(express.static(path.resolve(__dirname,process.env.PUBLIC_DIR)))
server.use('/auth', authRouter.router)
server.use('/products', productRouter.router)
server.use('/user',auth, userRouter.router)


// server.use((req,res,next) =>{
//     console.log(req.method,req.ip,req.get('User-Agent'),req.hostname);
//     next()
// })

// const auth = (req,res,next) =>{
//     // console.log(req.query);
//     // if(req.query.password === '123'){
//     //     next()
//     // } else{
//     //     res.sendStatus(401)
//     // }
//     next()
// }
// server.use(auth)











// server.get('/', (req,res) =>{
//     // res.send('<h1>hello</h1>')
//     // res.sendFile('F:/node-coder-dost/index.html')
//     // res.json(JSON.parse(data))
//     res.sendStatus(200)
// })


server.listen(process.env.PORT, () =>{
    console.log('Server Started');
})

