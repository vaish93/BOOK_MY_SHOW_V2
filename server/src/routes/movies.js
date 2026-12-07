const express = require('express');
const Movie = require('../models/Movie')
const ApiResponse = require('../core/ApiResponse')

const router = express.Router();

console.log("movie route")

router.get("/movies" , async (req,res)=>{
     console.log("1. GET /movies request received");
   const movies =  await Movie.find({})
   console.log("2. Movies fetched:", movies.length);
   res.json(ApiResponse.build(true,movies,"All Movies"))

})

router.get('/movies/:id' , async (req,res) => {
    const { id } = req.params;
    const movie = await Movie.findById(id);
    if(!movie){
        throw new NotFoundError("Movie not found");
    }

    res.json(ApiResponse.build(true,movie,'Movie details'));
})

router.get("/",(req,res)=>{
    res.send("Server is working")
})

module.exports = router; 