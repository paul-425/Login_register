// var mongoose = require("mongoose")


// async function connectToDatabase(){
//     try{
//         await mongoose.connect(process.env.MONGO_URL)
//         console.log("connected to the database");
//     }catch(error){
//         console.log("error",error);
//     }
// }

// module.exports = connectToDatabase


var mongoose = require("mongoose")

const connecteToDatabase= async()=>{
    try{
        await mongoose.connect(process.env.MONGO_URL)
        console.log("connecteToDatabase")
    }
    catch(error){
        console.log("error",error)
    }

}
module.exports = connecteToDatabase