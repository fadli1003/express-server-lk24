import User from '../models/user.model.js'

export const signUp = async (req, res, next) => {
	try {
		// const { email } = req.body
		// const existingUser = await User.find({email})
		// if(existingUser) res.status(409).json({message: 'User already exist'})

		const createdUser = await User.create(req.body)

		if (!createdUser) res.status(400).json({ message: 'User data should not empty' })

		res.status(201).json({ message: 'You are successfully registered', data: createdUser })
		next()
	} catch (err) {
		next(err)
	}
}

export const signIn = async (req, res, next) => {
	try {
		const { email } = req.body

		const user = await User.findOne({ email })
		if (!user) {
			const error = new Error('User is not exist in our record')
			error.statusCode = 401
			throw error
		}

		if (req.body.password !== user.password) {
			const error = new Error('Password isnt correct')
			error.statusCode = 401
			throw error
		}

		res.status(200).json({
			message: `Login success`,
			success: true,
			data: {
				name: user.name,
				email: user.email,
				role: user.role,
			},
		})
	} catch (err) {
		next(err)
	}
}

export const signOut = async (req, res, next) => {
	try {
    
  } catch (err) {
    next(err)
  }
}

export const editProfile = async (req, res, next) => {
	try {
		const user = await User.findById(req.params.id)
		if (!user) {
			const error = new Error('User not found')
			error.statusCode = 404
			throw error
		}

		res.status(200).json({ success: true, data: user })
	} catch (err) {
		next(err)
	}
}

export const updateProfile = async (req, res, next) => {
	try {
		const updatedUser = await User.findByIdAndUpdate(req.params.id, req.body, { new: true })

		if (!updatedUser) {
			const error = new Error('User not found')
			error.statusCode = 404
			throw error
		}

		res.status(200).json({ message: 'User information updated successfully', data: updatedUser })
	} catch (err) {
		next(err)
	}
}

export const deleteUser = async (req, res, next) => {
	try {
		const deletedUser = await User.findByIdAndDelete(req.params.id)

		if (!deletedUser) res.status(404).json({ error: 'User not found' })

		res.status(200).json({ message: 'User deleted successfully.' })
	} catch (err) {
		next(err)
	}
}
