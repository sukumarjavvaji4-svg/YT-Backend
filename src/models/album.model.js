const mongoose = require('mongoose')

const album = new mongoose.Schema({
    title:{
        type:String,
        required:true
    },
    musics:[{
        type:mongoose.Schema.Types.ObjectId,
        ref:"music",
        requried:true
    }],
    artist:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"user",
        requried:true
    }
})

const albumModel = mongoose.model('albums',album);
module.exports = albumModel