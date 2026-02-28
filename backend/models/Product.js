const mongoose = require('mongoose');

const ProductSchema = new mongoose.Schema({
    id:Number,
    product_title:{ type: String, required: true },
    product_info:String,
    product_desc:String,
    product_img:String,
    product_price:String,
    priority:Number,
    is_active:Boolean,
    created_at:Date,
    updated_at:{ type: Date, default: null },
    deleted_at:{ type: Date, default: null }
})

module.exports = mongoose.model("products", ProductSchema);