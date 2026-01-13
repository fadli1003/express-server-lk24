import mongoose from 'mongoose'

const userSchema = mongoose.Schema(
	{
		name: {
			type: String,
			reqiured: [true, 'Name is required.'],
			minlength: [3, 'Name must be atleast 3 characters.'],
			maxlength: [100, 'Name maximal 100 characters.'],
		},
		email: {
			type: String,
			required: [true, 'User Email is required'],
			unique: [true, 'Email has been taken'],
			trim: true,
			lowercase: [true, 'Email must be lowercase'],
			match: [/\S+@\S+\.\S+/, 'Please fill a valid email address'],
		},
		password: {
			type: String,
			required: [true, 'Password is required'],
			validate: {
				validator: function (value) {
					// Minimal 6 karakter, setidaknya 1 huruf & 1 angka
					return /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d@$!%*#?&]{6,}$/.test(value)
				},
				message: 'Password must be at least 6 characters and contain letters and numbers',
			},
		},
    image: {
      type: String,
      default: 'http://image.com',
      validate: {
        validator: (v) => {
          if (!v) return true;
          return /^https?:\/\/.+/.test(v);
        },
        message: 'Image must be a valid URL',
      },
    }

	},
	{ timestamps: true }
)

const User = mongoose.model('User', userSchema)
export default User