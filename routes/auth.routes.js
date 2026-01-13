import { Router, json } from "express"
import { signUp, signIn, editProfile, updateProfile } from "../controller/auth.controller.js"

const authRouter = Router()
authRouter.use(json())

authRouter.post('/', signUp)
authRouter.post('/:id', signIn)
authRouter.get('/:id', editProfile)
authRouter.put('/:id', updateProfile)

export default authRouter