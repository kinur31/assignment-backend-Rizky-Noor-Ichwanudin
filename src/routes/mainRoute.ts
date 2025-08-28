import { Router } from 'express';
import userRoute from './userRoute'
import authRoute from './authRoute'
import postRoute from './postRoute'

const mainRoute = Router();

mainRoute.use('/users', userRoute)
mainRoute.use('/auth', authRoute)
mainRoute.use('/post', postRoute)
export default mainRoute;