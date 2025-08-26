const fs = require('fs')
const jwt = require('jsonwebtoken');
const { model } = require('mongoose');
const {User} = require('../model/user')
const path = require('path');
const bcrypt = require('bcrypt');
const privateKey = fs.readFileSync(path.resolve(__dirname,'../private.key'),'utf-8')


exports.signUp = async(req,res) =>{
    // const user = new User(req.body);
    // user.save()
    // console.log(user);
    // res.status(201).json(req.body)
    try {
        const user = new User(req.body);
        const token = jwt.sign({ email: req.body.email }, privateKey, { algorithm: 'RS256' });
        const hash = bcrypt.hashSync(req.body.password, 10);
        user.token = token;
        user.password = hash;

        await user.save();
        res.status(201).json(user);
      } catch (err) {
        if (err.code === 11000) {
          return res.status(400).json({ error: "Email already registered" });
        }
        res.status(400).json({ error: err.message });
      }
    // userData.push(req.body)
}
exports.login = async(req,res) =>{
    try {
            const findUser = await User.findOne({email:req.body.email});
            const isAuth = bcrypt.compareSync(req.body.password, findUser.password);
            if(isAuth){

                const token = jwt.sign({ email: req.body.email }, privateKey, { algorithm: 'RS256' });
                findUser.token = token
                findUser.save()
                res.json(findUser)
            } else{
                res.sendStatus(401)
            }
            
        } catch (error) {
            console.log(error);
            res.status(401).json(error)
        }
   
}