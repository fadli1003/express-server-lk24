import { config } from "dotenv";

config({path: `.env.${process.env.NODE_ENV || 'development'}.local`})

export const { PORT, NODE_ENV, MONGO_LOCAL_URI, ARCJET_KEY, APP_NAME, JWT_SECRET } = process.env;