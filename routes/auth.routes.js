import { Router, json } from "express"
import { signUp, signIn, signOut, editProfile, updateProfile } from "../controller/auth.controller.js"

const authRouter = Router()
authRouter.use(json())

authRouter.post('/sign-up', signUp)
authRouter.post('/sign-in', signIn)
authRouter.post('/sign-out', signOut)
authRouter.get('/:id', editProfile)
authRouter.put('/:id', updateProfile)

export default authRouter