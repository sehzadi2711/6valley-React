const mongoose = require('mongoose');

const PageSchema = new mongoose.Schema({
    page_name:String,   
    title:String,
    desc:String,
    image:String,
    content_1:String,
    content_2:String,
    content_3:String
})

module.exports = mongoose.model("pages", PageSchema);