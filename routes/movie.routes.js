import { Router, json } from "express";
import { Movie } from "../models/movie.model.js";

const movieRouter = Router()
movieRouter.use(json())

movieRouter.get('/', (req, res) => res.status(200).json({message: 'movie list', data: req.body}))

movieRouter.post('/', async (req, res, next) => {
  try {
    const createdMovie = await Movie.create(req.body)
    if(!createdMovie) res.status(400).json({error: 'Movie data must sould not empty'})

    res.status(201).json({message: 'New movie added succesfully.'})
  } catch(err) {
    // next(err)
    res.status(400).json({error: err.message})
  }
})

export default movieRouter
