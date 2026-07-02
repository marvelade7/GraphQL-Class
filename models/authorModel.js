const mongoose = require('mongoose')

const AuthorSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            unique: true,
        },
        age: {
            type: Number,
            required: true,
        },
        gender: {
            type: String,
            required: true,
        },
        nationality: {
            type: String,
            required: true,
        }
    }
)

const authorModel = new mongoose.model('authors', AuthorSchema)
module.exports = authorModel