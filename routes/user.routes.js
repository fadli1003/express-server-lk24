import { Router, json } from "express";
import { getAllUsers } from "../controller/user.controller.js";
import { deleteUser } from "../controller/auth.controller.js";

const userRouter = Router()
userRouter.use(json())

userRouter.get('/', getAllUsers)
userRouter.delete('/:id', deleteUser)

export default userRouter