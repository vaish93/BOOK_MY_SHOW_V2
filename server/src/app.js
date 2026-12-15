const express = require('express');
const movieRoutes = require('./routes/movies')
const userRoutes = require('./routes/user');
const theatreRoutes = require('./routes/theatre');
const screeningRoutes = require('./routes/screenings');
const bookingRoutes = require('./routes/bookings');
const paymentRoutes = require('./routes/payments')
const chatRoutes = require("./routes/chat");
const cors = require('cors');
const {ApiError} = require('./core/ApiError');

const app = express();

app.use(express.json());
// app.use(cors({
//     origin: ['http://localhost:5173', 'http://localhost:5174'],
//     methods: ['GET', 'POST', 'PATCH','PUT','DELETE']
// }));

app.use(cors())

app
app.use(movieRoutes);
app.use(userRoutes);
app.use(theatreRoutes);
app.use(screeningRoutes);
app.use(bookingRoutes);
app.use(paymentRoutes);
app.use(chatRoutes);


//global exception handling
app.use((err,req,res,next)=>{
    console.log("🔥 ERROR MIDDLEWARE REACHED");
    console.log(err);
    if(err instanceof ApiError){
        const {status = 500,message = 'Something went wrong'} = err;
        return res.status(status).json(
        {
            success : false,
            message
        })
    }

    return res.status(500).json(
        { success: false , 
            message: 'Something went wrong'
        });
    
})

module.exports = app;
