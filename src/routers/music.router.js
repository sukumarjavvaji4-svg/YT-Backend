const express = require('express')
const musicrouter = express.Router();
const musicContoller = require('../controllers/music.controller.js')
const multer = require('multer')
const authMiddleware = require('../middlewares/auth.middleware.js')

const upload = multer({
    storage:multer.memoryStorage()
})

musicrouter.post('/upload',authMiddleware.middleware,upload.single("music"),musicContoller.artistMusic)
musicrouter.post('/albums',authMiddleware.middleware,musicContoller.albums)
musicrouter.get('/music',authMiddleware.authUser,musicContoller.getAllMusics)
musicrouter.get('/albums',authMiddleware.authUser,musicContoller.getAllAlbums);
musicrouter.get('/albums/:id',authMiddleware.authUser,musicContoller.getAlbumByID)
module.exports = musicrouter