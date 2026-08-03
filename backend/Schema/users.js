const mongoose = require('mongoose')

const userSchema = new mongoose.Schema({
    first_name: {
        type: String,
        required: true,
    },
    last_name: {
        type: String
    },
    email: {
        type: String,
        unique: true
    },
    phone: {
        type: Number
    },
    role: {
        type: String,
        enum: ['Admin', 'Manager', 'User']
    }
})

const userModel = mongoose.model('user', userSchema)

module.exports = { userModel }