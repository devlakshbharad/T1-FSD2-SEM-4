var express=require("express")
var app=express()

var path=require('path')

var hp=path.join("__dirname","..HTML")
var ip=path.join("__dirname","..IMAGE")
var cp=path.join("__dirname","..CSS")


app.use(express.static(hp,{index:"1.html"}))

app.use(express.static(ip))
app.use(express.static(cp))


app.listen(30000)