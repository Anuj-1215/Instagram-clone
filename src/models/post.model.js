const mongoose = require('mongoose')



const postSchema = new mongoose.Schema({
    capiton:{
        type: String,
        default: ""
    },
    imgURL:{
        type: String,
        required: [true, "ImgUrl is required for creating post"]
    },
    user: {
        ref: "users",
        type: mongoose.Schema.Types.ObjectId,
        required: [true, "user id is required for creating post"]
    }
})


const postModel = mongoose.model("post", postSchema)

module.exports = postModel