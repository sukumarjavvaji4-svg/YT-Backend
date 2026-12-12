const musicModel = require('../models/music.model.js');
const { uploadFile } = require('../services/storage.service.js');
const albumModel = require('../models/album.model.js')
const jwt = require('jsonwebtoken');

async function artistMusic(req, res) {
    

    const file = req.file;
    const { title } = req.body;
    const result = await uploadFile(file.buffer.toString('base64'));
    
    const music = await musicModel.create({
        uri: result.url,
        title,
        artist: req.user.id 
    });

    return res.status(201).json({
        message: "Successfully created",
        music: {
            id: music._id,
            url: music.uri,
            title: music.title,
            artist: music.artist
        }
    });
}

async function albums(req, res) {
  
  

  try {
    const { title, musics } = req.body;

    if (!title) {
      return res.status(400).json({ message: "Album title is required" });
    }

    const album = await albumModel.create({
      title,
      artist: req.user.id,
      musics: musics || [], 
    });

    return res.status(201).json({
      message: "Album created",
      album: {
        id: album._id,
        title: album.title,
        artist: album.artist,
        musics: album.musics,
      },
    });
  } catch (err) {
    console.error("Error creating album:", err);
    return res.status(500).json({ message: "Failed to create album", error: err.message });
  }
}

async function getAllMusics(req,res){
    const getMusic = await musicModel.find().populate("artist","username email");
    res.status(201).json({message:"Fetched successfully",musics:getMusic})
}

async function getAllAlbums(req,res){
    const album = await albumModel.find().limit(10).populate("artist","username email").populate("musics")
    res.json({
        message:"Albums fetched successfully",
        albums:album
    })
}

async function getAlbumByID(req,res){
    const id = await req.params.id;
    const albums = await albumModel.findById(id).populate("artist","username email").populate("musics")
    res.json({message:"Album fetched successfully",album:albums})
}
module.exports = { artistMusic,albums,getAllMusics,getAllAlbums,getAlbumByID };
