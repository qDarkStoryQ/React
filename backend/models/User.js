const { Schema, model} = require ('mongoose')

const UserSchema = new Schema({
    login: {
        type: String,
        uniqued: true,
        required: true
    },
    password: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true
    }
})

module.exports = model('User', UserSchema)