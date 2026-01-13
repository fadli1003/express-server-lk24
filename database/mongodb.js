import mongoose from 'mongoose'
import { MONGO_URI } from '../config/env.js'

export const connectDB = mongoose
	.connect(MONGO_URI)
	.then(console.log('mongodb connected successfully.'))
	.catch((e) => console.log(e))
