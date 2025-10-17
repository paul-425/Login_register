var express = require("express")

var authenticateMiddlware = require("../middleware/authenticate-middleware")


var router = express.Router()


router.get("/home",authenticateMiddlware,(req,res)=>{
    res.json({message:"Welcome to the Homepage"})
})



module.exports = router