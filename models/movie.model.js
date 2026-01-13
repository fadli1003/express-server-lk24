import mongoose from 'mongoose'

const movieSchema = mongoose.Schema({
	name: {
		type: String,
		required: true,
		minlength: [3, 'Movie name is to short.'],
		maxlength: [100, 'Movie name is to long.'],
	},
	genre: {
		type: String,
		enum: [
			'',
			'anime',
			'drama',
			'action',
			'cartoon',
			'sci-fi',
			'horror',
			'comedy',
			'life action',
			'trauma',
			'serial',
			'slice of life',
			'fake love',
			'bullshit love story',
			'bullshit',
		],
		default: '',
	},
	year: {
		type: Number,
		default: new Date().getFullYear(),
	},
	industry: {
		type: String,
		enum: [
			'',
			'hollywood',
			'bollywood',
			'k-drama',
			'j-drama',
			'anime',
			'asia',
			'cartoon',
			'indonesian',
			'thailand',
			'chinese',
		],
		default: '',
	},
	age: {
		type: String,
		enum: ['CD', '13+', '17+', '21+'],
		default: '13+',
	},
	thumbnail: {
		type: String,
		required: true,
		validate: {
			validator: (v) => {
				if (!v) return true
				return /^https?:\/\/.+/.test(v)
			},
			message: 'Image url must be a valid URL',
		},
	},
},{ timestamps: true });

// change key _id to id
movieSchema.virtual('id').get(function () {
	return this._id.toHexString();
});

movieSchema.set('toJSON', {
	virtuals: true,
});

export const Movie = mongoose.model('Movie', movieSchema)
