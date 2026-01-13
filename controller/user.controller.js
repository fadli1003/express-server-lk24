import User from "../models/user.model.js";

export const getAllUsers = async (req, res, next) => {
  try {
    const users = await User.find()
    if(!users) res.status(400).json({message: 'Something is wrong.'}) 
    
    res.status(200).json({message: 'Users List', data: users})
  } catch(err) {
    next(err)
  }
}


