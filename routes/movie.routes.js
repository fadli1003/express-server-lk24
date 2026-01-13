import { Router, json } from "express";
import { getMovies, createMovie } from "../controller/movie.controller.js";

const movieRouter = Router()
movieRouter.use(json())

movieRouter.get('/', getMovies)

movieRouter.post('/', createMovie)

export default movieRouter
