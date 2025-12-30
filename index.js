const express = require('express');
const app = express();
const qrcode = require('qrcode');
const path = require('path');

app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));
app.use(express.json());
app.use(express.urlencoded({extended:true}));

app.get("/",(req,res)=>{
    res.render('index');
})

app.post("/thankyou",(req,res)=>{
    const bodytagdata = req.body.textareatag;
    qrcode.toDataURL(bodytagdata,function name(err,data) {
        res.render("qrcode",{"datapass":data})  
    })    
})

app.listen(10000)