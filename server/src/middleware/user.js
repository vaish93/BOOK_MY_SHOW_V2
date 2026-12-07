const User = require('../models/User')
const { AuthenticationError, ForbiddenError, InternalServerError } = require("../core/ApiError");
const jwt = require('jsonwebtoken');


const JWT_SECRET = process.env.JWT_SECRET;

const isLoggedIn = (req,res,next)=>{
    const authHeader = req.header('Authorization') || '';
    const match = authHeader.match(/^Bearer\s+(.+)$/i);
    const token = match?.[1]?.trim();

    if (!token || token === 'null' || token === 'undefined') {
        return next(new AuthenticationError('Please login to continue'));
    }
    if (!JWT_SECRET) {
        return next(new InternalServerError('Authentication is not configured on the server'));
    }

    try {
        const { userId } = jwt.verify(token, JWT_SECRET);
        req.userId = userId;
        return next();
    } catch (error) {
        return next(new AuthenticationError('Your session is invalid or expired. Please sign in again.'));
    }
}

const isPartnerOrAdmin = async(req,res,next) => {
    const {userId} = req;
    const user = await User.findById(userId);

    if(!user || (!user.isPartner() && !user.isAdmin() )){
        throw new ForbiddenError('You are not allowed to access this');
    }
    next();
}

module.exports = {
    isLoggedIn,
    isPartnerOrAdmin
}
