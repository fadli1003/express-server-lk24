import { config } from "dotenv";

config({path: `.env.${process.env.NODE_ENV || 'development'}.local`})

export const { PORT, NODE_ENV, MONGO_URI, ARCJET_KEY, APP_NAME } = process.env;