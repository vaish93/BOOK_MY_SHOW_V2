import { useEffect, useState } from 'react';
import { Row, Col, Spin, Alert } from 'antd';
import { Link } from 'react-router';
import Movie from '../components/Movie';
import './AllMovies.css';
import { fetchMovies } from '../lib/apis';
import useHttp from '../hooks/useHttp';

const MovieBanner = ({ movies }) => {
    const [activeIndex, setActiveIndex] = useState(0);

    useEffect(() => {
        if (movies.length < 2) return undefined;

        const intervalId = window.setInterval(() => {
            setActiveIndex(index => (index + 1) % movies.length);
        }, 5000);

        return () => window.clearInterval(intervalId);
    }, [movies.length]);

    if (!movies.length) return null;

    const movie = movies[activeIndex % movies.length];
    const move = direction => {
        setActiveIndex(index => (index + direction + movies.length) % movies.length);
    };

    return (
        <section className="movie-banner" aria-label="Featured movies" aria-roledescription="carousel">
            <Link
                className="movie-banner-slide"
                to={`/movies/${movie._id}`}
                aria-label={`View details for ${movie.title}`}
            >
                {movie.posterUrl ? (
                    <img className="movie-banner-image" src={movie.posterUrl} alt={`${movie.title} banner`} />
                ) : (
                    <div className="movie-banner-image movie-banner-image-fallback" role="img" aria-label="Movie image unavailable">🎬</div>
                )}
                <div className="movie-banner-shade" />
                <div className="movie-banner-copy" key={movie._id || activeIndex}>
                    <p className="movie-banner-eyebrow">NOW SHOWING</p>
                    <h1>{movie.title}</h1>
                    {movie.rating != null && (
                        <p className="movie-banner-rating"><span aria-hidden="true">★</span> {movie.rating}/10</p>
                    )}
                </div>
            </Link>

            <button
                className="movie-banner-arrow movie-banner-arrow-left"
                type="button"
                onClick={() => move(-1)}
                aria-label="Show previous movie"
            >
                <span aria-hidden="true">‹</span>
            </button>

            <button
                className="movie-banner-arrow movie-banner-arrow-right"
                type="button"
                onClick={() => move(1)}
                aria-label="Show next movie"
            >
                <span aria-hidden="true">›</span>
            </button>

            <div className="movie-banner-pagination" aria-label={`Movie ${activeIndex + 1} of ${movies.length}`}>
                {movies.map((item, index) => (
                    <button
                        key={item._id || index}
                        type="button"
                        className={`movie-banner-dot${index === activeIndex ? ' is-active' : ''}`}
                        aria-label={`Show ${item.title}`}
                        aria-current={index === activeIndex ? 'true' : undefined}
                        onClick={() => setActiveIndex(index)}
                    />
                ))}
            </div>
        </section>
    );
};

const AllMovies = () => {
    
    const {data,error,isLoading,sendRequest} = useHttp(fetchMovies , true);

    useEffect(() => {
        sendRequest();
    }, []);

    const movies = Array.isArray(data) ? data : [];

    return (
        <div className="all-movies-page">
        {isLoading && (
            <div style={{textAlign: 'center' , minHeight: 200, display: 'flex' , alignItems: 'center' }}>
             <Spin size ='large' tip="Loading movies..."/>
            </div>
        )}
        {error && (
            <Alert 
             message = "Error loading movies"
             description = {error}
             type = "error"
             showIcon
             />
         )}

        {!isLoading && !error && (
        <>
            <MovieBanner movies={movies} />
            <h2 className="all-movies-heading">Movies in Theatres</h2>

            <Row gutter={[24, 32]}>
                {movies.map((movie) => (
                        <Col key={movie._id} xs={24} sm={12} md={8} lg={6}>
                            <Movie movie={movie} />
                        </Col>
                    ))}
            </Row>
        </>
        
    )
}
</div>
    )
}


export default AllMovies;
