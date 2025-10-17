
var express = require("express")
const authenticateMiddleware = require("../middleware/authenticate-middleware")
const adminMiddleware = require("../middleware/adminMiddleware")

var router = express.Router()

router.get("/admin",authenticateMiddleware,adminMiddleware,(req,res)=>{
    res.json({message : "welcome to the admin page"})
})

module.exports = router