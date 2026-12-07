import { useEffect, useState } from 'react';
import { Alert, Button, Modal, Select } from 'antd';
import { useNavigate } from 'react-router';
import { createBooking } from '../lib/apis';
import useHttp from '../hooks/useHttp';
import './SeatBookingModal.css';

const rows = ['A', 'B', 'C', 'D', 'E', 'F'];
const columns = Array.from({ length: 9 }, (_, index) => index + 1);
const currency = amount => `₹${amount.toLocaleString('en-IN', { maximumFractionDigits: 2 })}`;

export default function SeatBookingModal({ theatre, movieId, onClose }) {
    const navigate = useNavigate();
    const shows = theatre.screenings.flatMap(screening =>
        screening.price != null && Number.isFinite(Number(screening.price)) && Number(screening.price) >= 0
            ? (screening.showTimings || []).map((time, index) => ({
                value: `${screening._id}-${index}`, time, price: Number(screening.price),
                label: `${time} — ${currency(Number(screening.price))} per ticket`,
            })) : []);
    const [showId, setShowId] = useState(shows[0]?.value);
    const [seats, setSeats] = useState([]);
    const { data: booking, isLoading: submitting, error, sendRequest } = useHttp(createBooking);
    const show = shows.find(item => item.value === showId);
    const amount = show ? Number((show.price * seats.length).toFixed(2)) : 0;

    useEffect(() => {
        if (booking) {
            navigate('/checkout', { state: { booking } });
        }
    }, [booking, navigate]);

    const submit = () => {
        if (submitting || booking || !show || !seats.length) return;
        sendRequest({ theatreId: theatre._id, movieId, showTime: show.time, seats, amount });
    };

    return (
        <Modal open title={`Select seats — ${theatre.name}`} width={600}
            onCancel={() => { if (!submitting) onClose(); }}
            closable={!submitting} keyboard={!submitting} mask={{ closable: !submitting }}
            footer={booking ? <Button type="primary" onClick={onClose}>Done</Button> : <>
                <Button disabled={submitting} onClick={onClose}>Cancel</Button>
                <Button type="primary" loading={submitting} disabled={!show || !seats.length}
                    onClick={submit}>Confirm booking{seats.length > 0 ? ` · ${currency(amount)}` : ''}</Button>
            </>}>
            {booking ? <Alert type="success" showIcon title="Booking created"
                description="Taking you to secure checkout…" /> : <>
                {error && <Alert type="error" showIcon title={error} className="seat-booking-alert" />}
                {!shows.length && <Alert type="info" showIcon title="No bookable showtimes available." />}
                <label className="seat-booking-label" htmlFor="booking-showtime">Showtime</label>
                <Select id="booking-showtime" className="seat-booking-showtime" value={showId}
                    options={shows} disabled={submitting || !shows.length} placeholder="Select a showtime"
                    onChange={value => { setShowId(value); setSeats([]); }} />
                <div className="seat-booking-screen">SCREEN THIS WAY</div>
                <div className="seat-booking-grid" role="group" aria-label="Select seats, rows A to F, columns 1 to 9">
                    <span aria-hidden="true" />
                    {columns.map(column => <span className="seat-booking-heading" key={column}>{column}</span>)}
                    {rows.map(row => <div className="seat-booking-row" key={row}>
                        <span className="seat-booking-heading">{row}</span>
                        {columns.map(column => {
                            const seat = `${row}${column}`;
                            const selected = seats.includes(seat);
                            return <button key={seat} type="button" aria-label={`Seat ${seat}`} aria-pressed={selected}
                                className={`seat-booking-seat${selected ? ' is-selected' : ''}`}
                                disabled={submitting || !show}
                                onClick={() => setSeats(current => current.includes(seat)
                                    ? current.filter(value => value !== seat) : [...current, seat].sort())}>
                                {column}
                            </button>;
                        })}
                    </div>)}
                </div>
                <p className="seat-booking-summary" aria-live="polite">
                    {seats.length ? `Selected: ${seats.join(', ')} · Total: ${currency(amount)}` : 'Select one or more seats to continue.'}
                </p>
            </>}
        </Modal>
    );
}
