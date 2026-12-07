const express = require('express');
const mongoose = require('mongoose');
const Theatre = require('../models/Theatre');
const User = require('../models/User');
const { isLoggedIn, isPartnerOrAdmin} = require('../middleware/user');
const { BadRequestError, ForbiddenError, NotFoundError } = require('../core/ApiError');
const ApiResponse = require('../core/ApiResponse')

const router = express.Router();

router.post('/theatres', isLoggedIn,isPartnerOrAdmin, async(req,res)=>{
    const user = await User.findById(req.userId);
    if (!user || !['Admin', 'Partner'].includes(user.role)) {
        throw new ForbiddenError('Only Admin and Partner users can create theatres');
    }

    const { name, capacity, address, contactNo } = req.body || {};
    if (typeof name !== 'string' || !name.trim() ||
        typeof address !== 'string' || !address.trim() ||
        !Number.isSafeInteger(capacity) || capacity < 1 ||
        !/^\d{10}$/.test(String(contactNo ?? ''))) {
        throw new BadRequestError('Enter a name, address, positive whole-number capacity and 10-digit contact number');
    }

    const theatre = await Theatre.create({
        name: name.trim(), capacity, address: address.trim(), contactNo, user
    });
    res.json(ApiResponse.build(true,{theatre},'Theatre created successfully'));
});

router.get('/theatres' , isLoggedIn,isPartnerOrAdmin,async (req,res) =>{
    const theatres = await Theatre.find().populate({path: 'user' , select: '-password'});
    res.json(ApiResponse.build(true,{theatres},'Theatres fetched successfully'));
})

router.get('/theatres/:id' , isLoggedIn,isPartnerOrAdmin,async (req,res) =>{
    const {id} = req.params;
    if (!mongoose.isObjectIdOrHexString(id)) {
        throw new BadRequestError('Invalid theatre ID');
    }
    const theatre = await Theatre.findById(id).populate({path: 'user' , select: '-password'});
    if (!theatre) throw new NotFoundError('Theatre not found');
    res.json(ApiResponse.build(true,{theatre},'Theatre fetched successfully'));
})


module.exports = router;
