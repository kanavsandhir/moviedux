import React from "react";
import "../styles.css";

export default function MovieCard({movie,isWatchListed,toggleWatchlist}) {
    const errorHandler = (e) => {
        e.target.src = "images/default.jpg"; // Fallback image
    };

    const movieRating = (rating)=>{
        if(rating >= 8){
            return "rating-good";
        } else if(rating >= 5){
            return "rating-ok";
        } else {
            return "rating-bad";
        }
    }

    return(
        <div key={movie.id} className="movie-card">
            <img src={`images/${movie.image}`} alt={movie.title} onError={errorHandler}/>
            <div className="movie-card-info" >
                <h3 className="movie-tile">{movie.title}</h3>
                <div>
                    <span className="movie-card-genre">{movie.genre}</span>
                    <span className={`movie-card-rating ${movieRating(movie.rating)}`}>{movie.rating}</span>
                </div>
                
                <label className="switch">
                    <input type="checkbox" checked={isWatchListed} onChange={() => toggleWatchlist(movie.id)} />
                    <span className="slider">
                        <span className="slider-label">
                            {isWatchListed ? "Watchlisted":"Add To Watchlist?"}
                        </span>
                    </span>
                </label>
            </div>
        </div>
    );
}
