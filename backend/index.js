const express = require("express")
const cors = require("cors")
const app = express()
const nodemailer = require("nodemailer")
const { promises } = require("nodemailer/lib/xoauth2")
const mongoose = require("mongoose")
const dns = require("dns")


dns.setServers(["8.8.8.8", "1.1.1.1"])



app.use(cors({
    origin: "http://localhost:3000",
    methods: ["GET", "POST"],
    allowedHeaders: ["Content-Type"]
}))
app.use(express.json());

mongoose.connect("mongodb+srv://raj:12345@cluster0.hskenjc.mongodb.net/passkey").then(function(){
    console.log("connect to db..")
}).catch(function(error){
    console.log("failed to connect",error)
})

const credential = mongoose.model("credential",{},"bulkmail")



    
app.post("/sendmail",function(req,res){

    var msg = req.body.msg
    var emaillist = req.body.emaillist

    credential.find().then(function(data){
    const transport = nodemailer.createTransport({
    service:"gmail",

    auth:{
        user:data[0].toJSON().user,
        pass:data[0].toJSON().pass,
    },
});

new Promise(async function(resolve,reject) {
        try{
            for( var i=0; i<emaillist.length; i++){
         await transport.sendMail(
        {
            from:"paralogaraj33@gmail.com",
            to:emaillist[i],
            subject:"a message from bulkmail app",
            text:msg
        }
    )
    console.log("Email send to:"+emaillist[i])
}
resolve("success")
        }
        catch(error)
        {
            reject("failed")
        }
    }).then(function(){
        res.send(true)
    }).catch(function(){
        res.send(false)
    })
}).catch(function(error){
    console.log(error)
})


}
)
        


app.listen(5000,function(req,res){
    console.log("server started...")
    
})