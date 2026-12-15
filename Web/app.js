const express = require("express")
const app = express()
const PORT = 8080

const path = require("path")
app.set("view engine" , "ejs")
app.set("views" , path.join(__dirname , "/views"))

app.use(express.static("public"))
app.use(express.static(path.join(__dirname , "public")))

app.use(express.urlencoded({extended:true}))
app.use(express.json())

app.get("/get" , (req , res)=>{
    res.render("index.ejs")
})

app.listen(PORT , ()=>{
    console.log(`App is listening on the port ${PORT}`)
})