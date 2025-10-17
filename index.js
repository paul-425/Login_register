require("dotenv").config()
var express = require("express")

var connectToDatabase = require("./database/db")

var userRoute = require("./routes/user-routes")

var homeRoutes = require("./routes/home-routes")

var adminRoute = require("./routes/admin-route")



var cors = require("cors")

var app = express()

// connect to the data base


connectToDatabase()

// add the middle ware

app.use(express.json())

app.use("/api/auth",userRoute)

app.use("/api/welcome",homeRoutes)

app.use("/api/welcome",adminRoute)

app.use(cors())



var PORT = process.env.PORT || 3000
app.listen(PORT,()=>{
    console.log("The server is running");
})
// require("dotenv").config()
// var express= require("express")
// var connectToDatabase = require("./database/db")
// var userRoute = require("./routes/user-routes")
// var homeRoute = require("./routes/home-routes")

// var cors = require("cors")

// var app = express()

// connectToDatabase()

// app.use(express.json())

// app.use("/api/authentication",userRoute)
// app.use("/api/authentication",homeRoute)

// app.use(cors())


// var PORT = process.env.PORT || 3000
// app.listen(PORT,()=>{
//     console.log("The Server is running")
// })


// // require("dotenv").config()
// // var express = require("express")

// // var connectToDatabase = require("./database/db")
// // var userRoute = require("./routes/user-routes")
// // var cors = require("cors")

// // var app = express()

// // // connect to the data base


// // connectToDatabase()

// // // add the middle ware

// // app.use(express.json())

// // app.use("/api/auth",userRoute)

// // app.use(cors())



// // var PORT = process.env.PORT || 3000
// // app.listen(PORT,()=>{
// //     console.log("The server is running");
// // })

