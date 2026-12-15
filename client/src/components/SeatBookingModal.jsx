import { useEffect, useState } from 'react';
import { Alert, Button, Modal, Select } from 'antd';
import { useNavigate } from 'react-router';
import { createBooking } from '../lib/apis';
import useHttp from '../hooks/useHttp';
import './SeatBookingModal.css';

const columns = Array.from({ length: 9 }, (_, index) => index + 1);

const getRowLabel = rowIndex => {
    let number = rowIndex + 1;
    let label = '';

    while (number > 0) {
        number -= 1;
        label = String.fromCharCode(65 + (number % 26)) + label;
        number = Math.floor(number / 26);
    }

    return label;
};
const currency = amount => `₹${amount.toLocaleString('en-IN', { maximumFractionDigits: 2 })}`;

export default function SeatBookingModal({ theatre, movieId, onClose }) {
    const navigate = useNavigate();
    const totalSeats =
        Number.isSafeInteger(Number(theatre.capacity)) && Number(theatre.capacity) > 0
            ? Number(theatre.capacity)
            : 0;

    const rows = Array.from(
        { length: Math.ceil(totalSeats / columns.length) },
        (_, rowIndex) => {
            const label = getRowLabel(rowIndex);
            const seatCount = Math.min(
                columns.length,
                totalSeats - rowIndex * columns.length  
        );

            return {
                label,
                seats: Array.from(
                    { length: seatCount },
                    (_, columnIndex) => `${label}${columnIndex + 1}`
                )
            };
        }
    );
    const shows = theatre.screenings.flatMap(screening =>
        screening.showDate && screening.price != null && Number.isFinite(Number(screening.price)) && Number(screening.price) >= 0
            ? (screening.showTimings || []).map((time, index) => ({
                value: `${screening._id}-${index}`, date: screening.showDate.slice(0, 10),
                time, price: Number(screening.price),
                label: `${screening.showDate.slice(0, 10)} · ${time} — ${currency(Number(screening.price))} per ticket`,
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
        sendRequest({ theatreId: theatre._id, movieId, showDate: show.date, showTime: show.time, seats, amount });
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
                <div
                    className="seat-booking-grid"
                    role="group"
                    aria-label={`Select from ${totalSeats} seats`}
                >
                    <span aria-hidden="true" />
                    {columns.map(column => (
                        <span className="seat-booking-heading" key={column}>{column}</span>
                    ))}

                    {rows.map(row => (
                        <div className="seat-booking-row" key={row.label}>
                            <span className="seat-booking-heading">{row.label}</span>
                            {row.seats.map(seat => {
                                const selected = seats.includes(seat);

                                return (
                                    <button
                                        key={seat}
                                        type="button"
                                        aria-label={`Seat ${seat}`}
                                        aria-pressed={selected}
                                        className={`seat-booking-seat${selected ? ' is-selected' : ''}`}
                                        disabled={submitting || !show}
                                        onClick={() => setSeats(current =>
                                            current.includes(seat)
                                                ? current.filter(value => value !== seat)
                                                : [...current, seat].sort()
                                        )}
                                    >
                                        {seat.slice(1)}
                                    </button>
                                );
                            })}
                        </div>
                    ))}
                </div>
                <p className="seat-booking-summary" aria-live="polite">
                    {seats.length ? `Selected: ${seats.join(', ')} · Total: ${currency(amount)}` : 'Select one or more seats to continue.'}
                </p>
            </>}
        </Modal>
    );
}
