const mongoose = require('mongoose');

const ContactSchema = new mongoose.Schema({
    id:Number,
    name: { type: String, required: true },
    email: { type: String, required: true },
    subject:String,
    message:String,
    submitted_at:String
})

module.exports = mongoose.model("contacts", ContactSchema);