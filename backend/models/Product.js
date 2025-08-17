const {Schema, model} = require('mongoose')

const ProductSchema = new Schema({
    // _id: {
    //     type: Number,
    //     uniqued: true
    // },
    header: {
        type:String,
        required: true
    },
    image: {
        type: String
    },
    price: {
        type: Number
    }
})

module.exports = model('Product', ProductSchema)