const express = require('express')
const cookieparser = require('cookie-parser')
const router = require('./routers/auth.router.js')
const musicrouter = require('./routers/music.router.js')

const app = express();
app.use(express.json())
app.use(cookieparser())

app.use('/api/auth',router)
app.use('/music/post',musicrouter)

module.exports = app;