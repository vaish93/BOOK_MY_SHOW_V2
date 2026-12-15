const express = require('express');
const { isLoggedIn } = require('../middleware/user')
const Booking = require('../models/Booking');
const { BadRequestError } = require('../core/ApiError');
const ApiResponse = require('../core/ApiResponse');
const Theatre = require('../models/Theatre');


const router = express.Router();

router.post('/bookings', isLoggedIn, async (req, res) => {

    const { theatreId, movieId, amount, seats, showTime, showDate } = req.body;
    const { userId } = req;

    const hasDateFormat = typeof showDate === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(showDate);

    const parsedShowDate = hasDateFormat ? new Date(`${showDate}T00:00:00.000Z`) : null;

    if (
        !parsedShowDate ||
        Number.isNaN(parsedShowDate.getTime()) ||
        parsedShowDate.toISOString().slice(0, 10) !== showDate
    ) {
        throw new BadRequestError('Select a valid show date');
    }

    if (
        !Array.isArray(seats) ||
        seats.length === 0 ||
        seats.some(seat => typeof seat !== 'string') ||
        new Set(seats).size !== seats.length
    ) {
        throw new BadRequestError('Select valid seats');
    }

    const theatre = await Theatre.findById(theatreId).select('capacity');

    if (!theatre) {
        throw new BadRequestError('Theatre not found');
    }

    if (!Number.isSafeInteger(theatre.capacity) || theatre.capacity < 1) {
        throw new BadRequestError('Theatre capacity is not configured');
    }

    const isSeatWithinCapacity = seat => {
        const match = /^([A-Z]+)([1-9])$/.exec(seat);
        if (!match) return false;

        const rowNumber = [...match[1]].reduce(
            (number, letter) => number * 26 + letter.charCodeAt(0) - 64,
            0
        );
        const seatNumber = (rowNumber - 1) * 9 + Number(match[2]);

        return seatNumber <= theatre.capacity;
    };

    if (!seats.every(isSeatWithinCapacity)) {
        throw new BadRequestError('One or more selected seats are outside this theatre’s capacity');
    }

    const existingBooking = await Booking.findOne({
        theatre: theatreId,
        movie: movieId,
        showDate: parsedShowDate,
        seats: { $in: [...seats] },
        showTime: showTime
    });

    if (existingBooking) {
        throw new BadRequestError('Some of these seats are already booked');
    }

    const booking = await Booking.create(
        {
            theatre: theatreId,
            movie: movieId,
            showDate: parsedShowDate,
            user: userId,
            amount: amount,
            seats: seats,
            showTime: showTime

        }
    );

    res.json(ApiResponse.build(true, booking, 'Booking created successfully'))



})

module.exports = router;