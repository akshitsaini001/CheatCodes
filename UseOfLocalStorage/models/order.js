const mongoose = require('mongoose')

const cartSchema = new mongoose.Schema({
    items: [
        {
            name:String,
            unit: Number,
            price: Number,
            description:String
        }
    ]
});

const Cart = mongoose.model("Cart", cartSchema);
module.exports = Cart