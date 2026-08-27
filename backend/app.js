const express = require('express');
const cors = require('cors');

const app = express();
const route = require('../backend/routes/taskroutes');

//สร้าง middleware
app.use(cors());  //เชื่อมกะ react
app.use(express.json()); //เเปลง js object เป็น json
app.use('/task',route); //ใช้ route default

app.listen(5000 , () =>{
    console.log("server is running");
})

