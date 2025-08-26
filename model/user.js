const mongoose = require('mongoose')
const { Schema } = mongoose;


const userSchema = new Schema({
    firstName : {type:String, required:true},
    lastName : String,
    email :{
        type:String,
        required : true,
        unique:true,
        validate:{
            validator:(v) => {
                return /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/.test(v);
            },
            message: (props) => `${props.value} is not valid email`
        }
    },
    password : {type:String, minLength:6,required:true},
    token:String,

});

exports.User = mongoose.model('User', userSchema)
