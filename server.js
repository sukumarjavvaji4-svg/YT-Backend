const app = require('./src/app.js')
const createDB = require('./src/DB/db.js')

createDB()
  .then(() => {
    app.listen(process.env.PORT, () => {
      console.log("Port is running ", process.env.PORT)
    })
  })
  .catch((err) => {
    console.error("Server not started:", err.message)
    process.exit(1)
  })