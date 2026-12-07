const express = require('express');
const User = require('../models/User')
const  {BadRequestError}  = require('../core/ApiError');
const bcrypt = require('bcrypt');
const ApiResponse =require('../core/ApiResponse');
const jwt = require('jsonwebtoken');
const {isLoggedIn} = require('../middleware/user');

const router = express.Router();

const JWT_SECRET = process.env.JWT_SECRET;

 router.post('/register',  async(req,res)=>{
    
    
     const {email , username,password , role} = req.body;
     console.log("mycomment " ,req.body)
     const user = await User.findOne({email});
     console.log(user)

     if(user){
         throw new BadRequestError('User with this email is already registered');   
     }

     const hash = await bcrypt.hash(password,12);
     console.log(hash)

     const newUser = new User({email , username , password : hash, role });
    console.log(newUser);
    await newUser.save();
    res.json(ApiResponse.build(true , {email :newUser.email , role:newUser.role},'User created successfully'));
    

});

router.post('/login' , async(req,res)=>{
    const {email , password } = req.body;
    const user = await User.findOne({email});

    if(!user){
        throw new BadRequestError('Username or password is incorrect');
    }

    const isValid = await bcrypt.compare(password , user.password);

    if(!isValid){
        throw new BadRequestError('Username or password is incorrect');
    }

    //sign the token
    const token = jwt.sign({userId: user._id} , JWT_SECRET , {expiresIn : 3*24*60*60}) ;

    res.json(ApiResponse.build(true,{token},'Logged in Successfully'));
});

// router.get('/secret' , isLoggedIn, (req,res)=>{
//     const {userId} = req;
//     console.log("userid",userId);
//     res.send('SOME SECRET ONLY ACCESSIBLE AFTER LOGIN')
// });


router.get('/profile' , isLoggedIn , async(req,res) =>{
    const {userId} = req;
    const user = await User.findById(userId).select('-password');
    console.log(user);
    res.json(ApiResponse.build(true, {email: user.email, role: user.role}, 'User Profile'));
});
module.exports = router;