const express = require('express');
const {isLoggedIn , isPartnerOrAdmin} = require('../middleware/user');
const Screening = require('../models/Screening');
const ApiResponse = require('../core/ApiResponse');
const mongoose = require('mongoose');
const Theatre = require('../models/Theatre');
const Movie = require('../models/Movie');
const { BadRequestError, NotFoundError } = require('../core/ApiError');


const router = express.Router();

router.get('/screening/:movieId',async (req, res) => {
    const { movieId } = req.params;
    if (!mongoose.isObjectIdOrHexString(movieId)) {
        throw new BadRequestError('Invalid movie ID');
    }
    const screenings = await Screening.find({ movie: movieId })
        .populate('theatre', 'name address contactNo capacity');
    res.json(ApiResponse.build(true, screenings, 'All screenings for a movie'));
});

router.post('/screenings', isLoggedIn, isPartnerOrAdmin, async(req,res)=>{
    const {theatreId,movieId,price,showDate,showTimings} = req.body || {};
    const {userId} = req;
    if (!mongoose.isObjectIdOrHexString(theatreId) || !mongoose.isObjectIdOrHexString(movieId)) {
        throw new BadRequestError('Select a valid theatre and movie');
    }
    if (typeof price !== 'number' || !Number.isFinite(price) || price < 0) {
        throw new BadRequestError('Enter a non-negative ticket price');
    }

    const hasDateFormat = typeof showDate === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(showDate);
    const parsedShowDate = hasDateFormat ? new Date(`${showDate}T00:00:00.000Z`) : null;

    if (!parsedShowDate || Number.isNaN(parsedShowDate.getTime()) || parsedShowDate.toISOString().slice(0, 10) !== showDate) {
        throw new BadRequestError('Select a valid screening date');
    }

    if (!Array.isArray(showTimings) || showTimings.length === 0 ||
        showTimings.some(time => typeof time !== 'string' || !/^([01]\d|2[0-3]):[0-5]\d$/.test(time))) {
        throw new BadRequestError('Enter show times in 24-hour HH:mm format');
    }
    const [theatre, movie] = await Promise.all([Theatre.findById(theatreId), Movie.findById(movieId)]);
    if (!theatre) throw new NotFoundError('Theatre not found');
    if (!movie) throw new NotFoundError('Movie not found');
    
    const screening = await Screening.create({
        theatre: theatreId, movie: movieId,  showDate: parsedShowDate,price,
        showTimings: [...new Set(showTimings)], author: userId
    });
    res.json(ApiResponse.build(true,screening,'Screening created successfully'));

})


module.exports = router;
