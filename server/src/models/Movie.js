const mongoose = require("mongoose");

const movieSchema = new mongoose.Schema({
    title:{
        type:String,
        required:true,
        maxLength :30
    },
    posterUrl :String ,
    genres : [String],
    rating : {
        type:Number,
        min:0,
        max:10
    },
    description : String,
    cast : [
        {
            name:String,
            profilePicture :String

        }
    ]
},{timestamps : true})

const Movie = mongoose.model('Movie',movieSchema);

module.exports = Movie;