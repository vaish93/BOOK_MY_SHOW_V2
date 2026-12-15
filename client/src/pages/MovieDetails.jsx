import { useEffect, useState } from 'react';
import { Alert, Button, Spin } from 'antd';
import { Link, useParams } from 'react-router';
import { fetchMovieDetails, fetchMovieScreenings } from '../lib/apis';
import './MovieDetails.css';
import SeatBookingModal from '../components/SeatBookingModal';
import useHttp from '../hooks/useHttp';

const formatShowTime = time => {
    if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(time)) return time;
    const [hour, minute] = time.split(':');
    return `${Number(hour) % 12 || 12}:${minute} ${Number(hour) >= 12 ? 'PM' : 'AM'}`;
};

const MovieTheatres = ({ movieId }) => {
    const [bookingTheatre, setBookingTheatre] = useState(null);
    const { data: screenings, isLoading, error, sendRequest } = useHttp(fetchMovieScreenings, true);

    useEffect(() => {
        sendRequest(movieId);
    }, [movieId, sendRequest]);

    const theatres = new Map();
    (screenings || []).forEach(screening => {
        if (!screening.theatre) return;
        const { theatre } = screening;
        if (!theatres.has(theatre._id)) theatres.set(theatre._id, { ...theatre, screenings: [] });
        theatres.get(theatre._id).screenings.push(screening);
    });

    return (
        <section className="movie-details-container movie-details-theatres" aria-labelledby="theatres-title">
            <div className="movie-theatres-heading">
                <div>
                    <p className="movie-theatres-eyebrow">ON THE BIG SCREEN</p>
                    <h2 id="theatres-title">Theatres & showtimes</h2>
                    <p>Find a theatre and explore show timings.</p>
                </div>
                {!isLoading && !error && theatres.size > 0 && (
                    <span className="movie-theatres-count">{theatres.size} {theatres.size === 1 ? 'theatre' : 'theatres'}</span>
                )}
            </div>
            {isLoading && <div role="status" className="movie-theatres-empty"><Spin /> Loading theatres...</div>}
            {error && <Alert type="error" title="Unable to load theatres" description={error} showIcon
                action={<Button onClick={() => sendRequest(movieId)}>Retry</Button>} />}
            {!isLoading && !error && (theatres.size === 0
                ? <div className="movie-theatres-empty"><h3>No screenings yet</h3><p>Showtimes will appear here when theatres add this movie.</p></div>
                : <ul className="movie-details-theatre-list">
                    {[...theatres.values()].map(theatre => (
                        <li key={theatre._id}>
                            <div className="movie-theatre-header">
                                <div className="movie-theatre-avatar" aria-hidden="true">{(theatre.name || 'T').trim().slice(0, 1).toUpperCase()}</div>
                                <div className="movie-theatre-info">
                                    <h3>{theatre.name}</h3>
                                    <p>{theatre.address || 'Address not provided'}</p>
                                </div>
                            </div>
                            <div className="movie-theatre-shows">
                                {theatre.screenings.map(screening => (
                                    <div className="movie-details-screening" key={screening._id}>
                                        <div className="movie-theatre-price">
                                            <span>Ticket price</span>
                                            <strong>{screening.price != null ? `₹${Number(screening.price).toLocaleString('en-IN', { maximumFractionDigits: 2 })}` : 'Not provided'}</strong>
                                            <small>per ticket</small>
                                        </div>
                                        <div className="movie-theatre-times">
                                            {screening.showDate && (
                                                <div style={{ marginBottom: 12 }}>
                                                    <span className="movie-theatre-times-label">Screening date</span>
                                                    <div>
                                                        <time dateTime={screening.showDate.slice(0, 10)}>
                                                            {new Date(`${screening.showDate.slice(0, 10)}T00:00:00`).toLocaleDateString(
                                                                'en-IN',
                                                                { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' }
                                                            )}
                                                        </time>
                                                    </div>
                                                </div>
                                            )}
                                            <span className="movie-theatre-times-label">Show timings</span>
                                            <div className="movie-theatre-time-list">
                                                {screening.showTimings?.length ? screening.showTimings.map((time, index) => (
                                                    <span className="movie-theatre-time" key={`${time}-${index}`}>{formatShowTime(time)}</span>
                                                )) : <span>Timings not provided</span>}
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <div className="movie-theatre-footer">
                                <Button className="movie-theatre-book" type="primary" htmlType="button" onClick={() => setBookingTheatre(theatre)}>Book Ticket <span aria-hidden="true">→</span></Button>
                            </div>
                        </li>
                    ))}
                </ul>)}
            {bookingTheatre && <SeatBookingModal theatre={bookingTheatre} movieId={movieId}
                onClose={() => setBookingTheatre(null)} />}
        </section>
    );
};

const MovieDetailsContent = ({ id }) => {
    const [posterFailed, setPosterFailed] = useState(false);
    const { data: movie, error, isLoading, sendRequest } = useHttp(fetchMovieDetails, true);

    useEffect(() => {
        sendRequest(id);
    }, [id, sendRequest]);

    return (
        <div className="movie-details">
            <div className="movie-details-container">
                <Link className="movie-details-back" to="/">← Back to movies</Link>
            </div>

            {isLoading && (
                <div className="movie-details-status" role="status">
                    <Spin size="large" />
                    <p>Loading movie details…</p>
                </div>
            )}

            {error && (
                <div className="movie-details-container movie-details-status">
                    <Alert type="error" showIcon title="Unable to load movie" description={error} />
                    <Button onClick={() => sendRequest(id)}>Try again</Button>
                </div>
            )}

            {movie && (
                <>
                    <section className="movie-details-hero" aria-labelledby="movie-title">
                        <div className="movie-details-container movie-details-hero-inner">
                            {movie.posterUrl && !posterFailed ? (
                                <img className="movie-details-poster" src={movie.posterUrl}
                                    alt={`${movie.title} poster`} onError={() => setPosterFailed(true)} />
                            ) : (
                                <div className="movie-details-poster movie-details-poster-fallback">Poster unavailable</div>
                            )}
                            <div className="movie-details-summary">
                                <p className="movie-details-eyebrow">MOVIE DETAILS</p>
                                <h1 id="movie-title">{movie.title}</h1>
                                <div className="movie-details-rating">
                                    <span className="movie-details-star" aria-hidden="true">★</span>
                                    {movie.rating != null ? (
                                        <span><strong>{movie.rating}</strong> / 10</span>
                                    ) : <span>Not yet rated</span>}
                                </div>
                            </div>
                        </div>
                    </section>

                    <MovieTheatres key={id} movieId={id} />

                    <section className="movie-details-container movie-details-cast" aria-labelledby="cast-title">
                        <h2 id="cast-title">Cast</h2>
                        {Array.isArray(movie.cast) && movie.cast.length > 0 ? (
                            <ul className="movie-details-cast-list">
                                {movie.cast.map((member, index) => (
                                    <li key={member._id || `${member.name}-${index}`}>
                                        <div className="movie-details-initials" aria-hidden="true">
                                            {(member.name || '?').split(/\s+/).filter(Boolean).map((part) => part[0]).slice(0, 2).join('')}
                                        </div>
                                        <h3>{member.name}</h3>
                                        {member.alias && <p>as {member.alias}</p>}
                                    </li>
                                ))}
                            </ul>
                        ) : <p>Cast details are not available yet.</p>}
                    </section>
                </>
            )}
        </div>
    );
};

export default function MovieDetails() {
    const { id } = useParams();
    return <MovieDetailsContent key={id} id={id} />;
}
