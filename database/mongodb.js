import mongoose from 'mongoose'
import { MONGO_LOCAL_URI } from '../config/env.js'

export const connectDB = mongoose
	.connect(MONGO_LOCAL_URI)
	.then(console.log('Mongodb connected successfully.'))
	.catch((e) => console.error(e))
