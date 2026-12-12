const mongoose = require('mongoose')
const userSchema = new mongoose.Schema({
    username : {
        type : String,
        requried : true,
        unique : true
    },
    email : {
        type : String,
        requried: true,
        unique : true
    },
    password : {
        type : String,
        requried : true
    },
    role : {
        type : String,
        enum : ['user','artist'],
        default : 'user',
        requried : true
    }
})

const userModel = mongoose.model("user",userSchema)
module.exports = userModel