import express, { json } from 'express'
import usersRouter from './routes/users/users.router.js';

const app = express();

app.use(express.json())
app.use('/users', usersRouter)

export default app 