import { Movie } from "../models/movie.model.js";

export const getMovies = async (req, res, next) => {
  try {
    const movies = await Movie.find()

    if(movies.length === 0) res.status(200).json({message: 'We dont have any movies yet.'})

    res.status(200).json({message: 'Movie List', moviesList: movies})
  } catch (err) {
    next(err)
  }
}

export const createMovie = async (req, res, next) => {
  try {
    const createdMovie = await Movie.create(req.body)
    if(!createdMovie) res.status(400).json({error: 'Movie data must sould not empty'})

    res.status(201).json({message: 'New movie added succesfully.', data: createdMovie})
  } catch(err) {
    // next(err)
    res.status(400).json({error: err.message})
  }
}