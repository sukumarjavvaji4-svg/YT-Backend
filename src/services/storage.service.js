const ImageKit = require('@imagekit/nodejs'); 
require("dotenv").config();
const imageClient = new ImageKit({
    privateKey: process.env.ImageKit_Key,
    urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT
});

async function uploadFile(file) {
    const result = await imageClient.files.upload({
        file,
        fileName: "music_" + Date.now(),
        folder: "YT_Backend/music"
    });
    return result;
}

module.exports = { uploadFile };
