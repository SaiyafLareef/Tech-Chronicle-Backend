import express from 'express'
import { httpGetUser } from './users.controller.js'

const usersRouter = express.Router()

usersRouter.get('/', httpGetUser)

export default usersRouter