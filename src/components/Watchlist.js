import React from 'react';
import MovieCard from './MovieCard';

export default function Watchlist({movies, watchlist, toggleWatchlist}){
    const watchlistedMovies = movies.filter(movie => watchlist.includes(movie.id));

    return (
        <>
        <div className='watchlist-header'>
            <h2>Your Watchlist</h2>
        </div>
        <div className="movies-grid">
                {
                    watchlistedMovies.map(movie=>
                    (
                        <MovieCard key={movie.id} movie={movie} isWatchListed={watchlist.includes(movie.id)} toggleWatchlist={toggleWatchlist}></MovieCard>
                    )
                    )
                }
        </div>
        </>
    );
}