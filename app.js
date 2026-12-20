const express = require('express');
const app = express();
const hostName = '127.0.0.1';
const PORT = 3000;
const multer = require('multer');
const path = require('path')

const uplods_folder = './uplods'


const storage = multer.diskStorage({
    destination:(req,file,cb)=>{
        cb(null,uplods_folder);
    },
    filename:(req,file,cb)=>{
        const fileExt = path.extname(file.originalname);
        const fileName = file.originalname
        .replace(fileExt,'')
        .toLowerCase()
        .split('')
        .join('') +'-'+ Date.now();
        cb(null,fileName + fileExt)
    }
});

const uplod = multer({
    storage:storage
});

app.get('/',(req,res)=>{
    res.sendFile(__dirname + '/views/form.html');
});

app.post('/',
    uplod.fields([
        {name:'firstFile',maxCount:1},
        {name:'secondFile',maxCount:2},
    ]),
    (req,res)=>{
        res.send('file uoloded successfully')
});

module.exports = {app, hostName, PORT}