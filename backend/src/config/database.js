const { default: mongoose } = require('mongoose')
const monggose = require('mongoose')


async function ConnectToDatabase(){
    await mongoose.connect(process.env.MONGO_URI)


    console.log('====================================');
    console.log("Connected to Database");
    console.log('====================================');
}


module.exports = ConnectToDatabase