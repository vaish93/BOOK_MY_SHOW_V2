const express = require('express');
const Stripe = require('stripe');
const Payment = require('../models/Payment');
const Booking = require('../models/Booking');
const ApiResponse = require('../core/ApiResponse');
const { isLoggedIn } = require('../middleware/user');

const router = express.Router();

router.post('/payments', isLoggedIn, async (req, res, next) => {
  let payment;
  try {
    const { bookingId, method = 'stripe' } = req.body;

    if (!bookingId) {
      return res.status(400).json(
        ApiResponse.build(false, null, 'bookingId is required')
      );
    }

    if (String(method).toLowerCase() !== 'stripe') {
      return res.status(400).json(
        ApiResponse.build(false, null, 'Only Stripe payments are supported')
      );
    }

    if (!process.env.STRIPE_SECRET_KEY) {
      return res.status(500).json(
        ApiResponse.build(false, null, 'Stripe is not configured on the server')
      );
    }

    // Use the authenticated user's booking and its stored amount. Never charge
    // an amount supplied by the browser.
    const booking = await Booking.findOne({ _id: bookingId, user: req.userId })
      .populate('movie', 'title');

    if (!booking) {
      return res.status(404).json(
        ApiResponse.build(false, null, 'Booking not found')
      );
    }

    const amountInMinorUnits = Math.round(Number(booking.amount) * 100);
    if (!Number.isSafeInteger(amountInMinorUnits) || amountInMinorUnits < 1) {
      return res.status(400).json(
        ApiResponse.build(false, null, 'Booking amount must be greater than zero')
      );
    }

    //testcard - 4000 0035 6000 0008
    payment = await Payment.create({
      method: 'stripe',
      amount: Number(booking.amount),
      bookingId: booking._id.toString(),
      userId: req.userId,
      status: 'PENDING',
    });

    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
    const clientUrl = (process.env.CLIENT_URL ).replace(/\/$/, '');
    const session = await stripe.checkout.sessions.create({
        ui_mode: 'embedded_page',
        mode: 'payment',
        line_items: [{
          price_data: {
            currency: (process.env.STRIPE_CURRENCY || 'inr').toLowerCase(),
            product_data: { name: `${booking.movie?.title || 'Movie'} tickets` },
            unit_amount: amountInMinorUnits,
          },
          quantity: 1,
        }],
        metadata: {
          paymentId: payment._id.toString(),
          bookingId: booking._id.toString(),
          userId: req.userId,
        },
        return_url: `${clientUrl}/payment/return?session_id={CHECKOUT_SESSION_ID}`,
    });

    payment.sessionId = session.id;
    await payment.save();

    return res.status(201).json(ApiResponse.build(true, {
      payment,
      clientSecret: session.client_secret,
    }, 'Stripe Checkout session created'));
  } catch (error) {
    if (payment && !payment.sessionId) {
      payment.status = 'CANCELLED';
      await payment.save().catch(() => {});
    }

    // Stripe's message contains actionable setup details (for example, an
    // invalid/revoked key or unsupported currency) and never includes the key.
    if (error.type?.startsWith('Stripe')) {
      console.error('Stripe Checkout session creation failed:', error.message);
      return res.status(502).json(
        ApiResponse.build(false, null, `Stripe could not create checkout: ${error.message}`)
      );
    }
    return next(error);
  }
});

router.get('/payments/session-status', isLoggedIn, async (req, res, next) => {
  try {
    if (!process.env.STRIPE_SECRET_KEY) {
      return res.status(500).json(
        ApiResponse.build(false, null, 'Stripe is not configured on the server')
      );
    }

    const { session_id: sessionId } = req.query;
    if (!sessionId) {
      return res.status(400).json(
        ApiResponse.build(false, null, 'session_id is required')
      );
    }

    const payment = await Payment.findOne({ sessionId, userId: req.userId });
    if (!payment) {
      return res.status(404).json(
        ApiResponse.build(false, null, 'Payment session not found')
      );
    }

    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
    const session = await stripe.checkout.sessions.retrieve(sessionId);
    if (session.metadata?.paymentId !== payment._id.toString()) {
      return res.status(404).json(
        ApiResponse.build(false, null, 'Payment session not found')
      );
    }

    // This endpoint reflects the processor's current status. Production
    // fulfillment should be driven by a verified Stripe webhook.
    if (session.payment_status === 'paid' && payment.status !== 'PAID') {

      payment.status = 'PAID';
      await payment.save();
    }

    return res.json(ApiResponse.build(true, {
      paymentId: payment._id,
      stripeSessionId: session.id,
      stripePaymentIntentId: session.payment_intent,
      amount: payment.amount,
      status: session.status,
      amount: payment.amount,
      paymentStatus: session.payment_status,
      customerEmail: session.customer_details?.email || null,
    }, 'Payment session status retrieved'));
  } catch (error) {
    return next(error);
  }
});

module.exports = router;
