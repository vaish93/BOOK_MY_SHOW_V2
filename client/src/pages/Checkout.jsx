import { useCallback, useEffect, useState } from 'react';
import { Alert, Button, Descriptions, Spin } from 'antd';
import { EmbeddedCheckout, EmbeddedCheckoutProvider } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import { Link, Navigate, useLocation, useNavigate } from 'react-router';
import { createPayment, fetchPaymentStatus } from '../lib/apis';
import useHttp from '../hooks/useHttp';

const publishableKey = import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY;

const stripePromise = publishableKey ? loadStripe(publishableKey) : null;

function Checkout() {
    const { state } = useLocation();
    const booking = state?.booking;
    const [error, setError] = useState('');

    const fetchClientSecret = useCallback(async () => {
        setError('');
        try {
            const response = await createPayment(booking._id);
            const clientSecret = response.payload?.clientSecret;
            if (!response.success || !clientSecret) {
                throw new Error(response.message || 'Could not start checkout.');
            }
            return clientSecret;
        } catch (requestError) {
            const message = requestError.response?.data?.message || requestError.message || 'Could not start checkout.';
            setError(message);
            throw requestError;
        }
    }, [booking?._id]);

    if (!booking?._id) return <Navigate to="/" replace />;

    return (
        <main style={{ maxWidth: 960, margin: '2rem auto', padding: '0 1rem' }}>
            <Link to={`/movies/${booking.movie}`}>← Back to movie</Link>
            <h1>Secure checkout</h1>
            <p>Booking {booking._id} · {booking.seats?.join(', ')} · ₹{Number(booking.amount).toLocaleString('en-IN')}</p>
            {!publishableKey ? (
                <Alert type="error" showIcon title="Stripe is not configured"
                    description="Set VITE_STRIPE_PUBLISHABLE_KEY in the client environment and restart the frontend." />
            ) : error ? (
                <Alert type="error" showIcon title="Unable to start payment" description={error}
                    action={<Button onClick={() => setError('')}>Try again</Button>} />
            ) : (
                <div id="checkout">
                    <EmbeddedCheckoutProvider stripe={stripePromise} options={{ fetchClientSecret }}>
                        <EmbeddedCheckout />
                    </EmbeddedCheckoutProvider>
                </div>
            )}
        </main>
    );
}

export function PaymentReturn() {
    const location = useLocation();
    const navigate = useNavigate();
    const sessionId = new URLSearchParams(location.search).get('session_id');
    const { data: result, error, isLoading, sendRequest } = useHttp(fetchPaymentStatus, true);

    useEffect(() => {
        if (sessionId) sendRequest(sessionId);
    }, [sessionId, sendRequest]);

    if (!sessionId) {
        return <main style={{ maxWidth: 760, margin: '3rem auto', padding: '0 1rem' }}>
            <Alert type="error" showIcon title="Could not confirm payment"
                description="No payment session was provided." />
            <p><Link to="/">Return to movies</Link></p>
        </main>;
    }

    if (isLoading) {
        return <main style={{ maxWidth: 760, margin: '3rem auto', padding: '0 1rem', textAlign: 'center' }}>
            <Spin size="large" /><p>Confirming your payment…</p>
        </main>;
    }

    const paid = result?.paymentStatus === 'paid';
    const paymentDetails = result && (
        <Descriptions bordered size="small" column={2} style={{ marginTop: 20 }}>
            <Descriptions.Item label="Payment ID">{result.paymentId || '—'}</Descriptions.Item>
            <Descriptions.Item label="Amount">{result.amount != null ? `₹${Number(result.amount).toLocaleString('en-IN', { minimumFractionDigits: 2 })}` : '—'}</Descriptions.Item>
            <Descriptions.Item label="Checkout status">{result.status || '—'}</Descriptions.Item>
            <Descriptions.Item label="Payment status">{result.paymentStatus || '—'}</Descriptions.Item>
            <Descriptions.Item label="Customer email">{result.customerEmail || '—'}</Descriptions.Item>
        </Descriptions>
    );

    return (
        <main style={{ maxWidth: 760, margin: '3rem auto', padding: '0 1rem' }}>
            {error ? <Alert type="error" showIcon title="Could not confirm payment" description={error}
                action={<Button onClick={() => navigate('/')}>Back to movies</Button>} /> : (
                <Alert type={paid ? 'success' : 'warning'} showIcon
                    title={paid ? 'Payment successful' : 'Payment not completed'}
                    description={paid
                        ? `Your payment is confirmed${result.customerEmail ? ` for ${result.customerEmail}` : ''}. Payment status: ${result.paymentStatus}.`
                        : `Checkout status: ${result.status}; payment status: ${result.paymentStatus}.`} />
            )}
            {!error && paid && paymentDetails}
            <p><Link to="/">Return to movies</Link></p>
        </main>
    );
}

export default Checkout;
