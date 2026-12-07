import { Link } from 'react-router';
import { Card } from 'antd';
import './Movie.css';

const Movie = ({ movie }) => {
    const genres = Array.isArray(movie.genres)
        ? movie.genres.join('/')
        : movie.genre || '';

    return (
        <Link className="movie-link" to={`/movies/${movie._id}`} aria-label={`View details for ${movie.title}`}>
        <Card
            hoverable
            className="movie-card"
            styles={{ body: { padding: '12px 4px 4px' } }}
            cover={
                <div className="movie-poster-wrap">
                    <img
                        className="movie-poster"
                        alt={movie.title}
                        src={movie.posterUrl}
                    />
                    {movie.rating != null && (
                        <div className="movie-rating-bar">
                            <span className="movie-star">★</span>
                            <span>
                                {movie.rating}/10
                                {movie.upvotes ? `  ${movie.upvotes.toLocaleString()} Votes` : ''}
                            </span>
                        </div>
                    )}
                </div>
            }
        >
            <Card.Meta
                title={<span className="movie-title">{movie.title}</span>}
                description={<span className="movie-genres">{genres}</span>}
            />
        </Card>
        </Link>
    );
};

export default Movie;
