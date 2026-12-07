import express from 'express'
import path from 'path'
import bodyParser from 'body-parser'
import cookieParser from 'cookie-parser'
import compress from 'compression'
import cors from 'cors'
import helmet from 'helmet'
import userRoutes from './routes/user.routes.js'
import authRoutes from './routes/auth.routes.js'
import bookRoutes from './routes/book.routes.js'
import loanRoutes from './routes/loan.routes.js'

const app = express()
const CURRENT_WORKING_DIR = process.cwd()

app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(bodyParser.json())
app.use(bodyParser.urlencoded({ extended: true }))
app.use(cookieParser())
app.use(compress())
app.use(helmet())
app.use(cors())

// the built react pages
app.use(express.static(path.join(CURRENT_WORKING_DIR, 'client/dist')))

app.use('/', userRoutes)
app.use('/', authRoutes)
app.use('/', bookRoutes)
app.use('/', loanRoutes)

// express-jwt throws UnauthorizedError when the token is bad
app.use((err, req, res, next) => {
  if (err.name === 'UnauthorizedError') {
    res.status(401).json({ error: err.name + ': ' + err.message })
  } else if (err) {
    res.status(400).json({ error: err.name + ': ' + err.message })
    console.log(err)
  }
})

export default app
