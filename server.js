import dotenv from 'dotenv'
dotenv.config()
import config from './config/config.js'
import app from './server/express.js'
import mongoose from 'mongoose'
import path from 'path'

mongoose.Promise = global.Promise
mongoose.connect(config.mongoUri)
  .then(() => {
    console.log('Connected to the database!')
  })

mongoose.connection.on('error', () => {
  // no address here so the password does not show in the logs
  throw new Error('unable to connect to database')
})

app.get('/', (req, res) => {
  res.json({ message: 'Welcome to the Library app.' })
})

// any other page goes to react so refresh works
app.use((req, res) => {
  res.sendFile(path.join(process.cwd(), 'client/dist/index.html'))
})

app.listen(config.port, (err) => {
  if (err) {
    console.log(err)
  }
  console.info('Server started on port %s.', config.port)
})
