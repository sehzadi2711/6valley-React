const mongoose = require('mongoose');

const TeamSchema = new mongoose.Schema({
    emp_name:String,   
    emp_position:String,
    emp_img:String,
    created_at:String
})

module.exports = mongoose.model("teams", TeamSchema);