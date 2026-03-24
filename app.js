const express = require("express");

const app= express();
const PORT =3000;

app.get("/", (req,res)=>{
    res.send('WELCOME TO THE NODE APP RUNNING IN DOCKER VIA GITHUB ACTIONS');
});

app.listen(PORT, ()=> {
    console.log('server is running on port 3000');
});