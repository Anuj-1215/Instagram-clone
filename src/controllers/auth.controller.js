const userModel = require('../models/user.model')
const crypto = require('crypto')
const jwt = require('jsonwebtoken')


async function registerController ( req, res ) {
    const { email, username, password, bio, profileImage } = req.body

    const isUserAlreadyExist = await userModel.findOne({
        $or: [
            {username},
            {email}
        ]
    })

    if(isUserAlreadyExist){
        return res.status(409)
            .json({
                message: isUserAlreadyExist.email === email ? "User already exist with this Email" : "User already exist with this username"
            })
    }

    const hashedPassword = crypto.createHash('sha256').update(password).digest('hex')

    const user = await userModel.create({
        username,
        email,
        bio,
        profileImage,
        password: hashedPassword
    })

    const token = jwt.sign({
        id: user._id
    },
        process.env.JWT_SECRET,
        {expiresIn: '7d'}
    )

    res.cookie("token", token)

    res.status(201).json({
        message: "User registered sucessfully",
        user: {
            email: user.email,
            username: user.username,
            bio: user.bio,
            profileImage: user.profileImage
        }
    })
}

async function loginController (req, res) {
    const {username, email, password} = req.body

    const user = await userModel.findOne({
        $or: [
        {
            username: username
        },

        {
            email: email
        }
    ]
    })

    if (!user){
        res.status(404).json({
            message: "User not found"
        })
    }
    const hash = crypto.createHash('sha256').update(password).digest('hex')

    const isPasswordValid = hash == user.password

    if(!isPasswordValid){
        return res.status(401).json({
            message: "Invalid password"
        })
    }

    const token = jwt.sign(
        {id: user._id},
        process.env.JWT_SECRET,
        {expiresIn: '7d'}
    )

    res.cookie('token', token)

    res.status(200).json({
        message: "User loggedIn successfully",
        user:{
            username: user.username,
            email: user.email,
            bio: user.bio,
            profileImage: user.profileImage
        }
    })

}

module.exports = {
    registerController,
    loginController
}