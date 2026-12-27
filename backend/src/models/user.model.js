const mongoose = require('mongoose')

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        unique: [true, 'Username already exists'],
        required: [true, 'Username is required']
    },

    password: {
        type: String,
        required: [true, 'Password is required'],
        select: false
    },

    email: {
        type: String,
        unique: [true, 'email is required'],
        required: [true, 'email aready exist']
    },

    bio: String,

    profileImage: {
        type: String,
        default: "https://ik.imagekit.io/gspoa7axo4/default%20user%20image.webp"
    },

    followers: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "user"
    }],

    followee: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "user"
    }]
})

const userModel = mongoose.model("user", userSchema)

module.exports = userModel