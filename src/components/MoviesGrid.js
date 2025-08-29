import React from 'react';
import {useState} from 'react';
import MovieCard from './MovieCard';

export default function MoviesGrid({movies,watchlist,toggleWatchlist}){

    const [searchItem,setSearchItem]=useState("");

    const [genre,setGenre]=useState("All");
    const [rating,setRating]=useState("All");

    
    const handleSearchItem=(e)=>{
        setSearchItem(e.target.value)
    };

    let filteredMovies=movies.filter(
       movie=> movie.title.toLowerCase().includes(searchItem.toLowerCase())
    );
    
    const handleGenre=(e)=>{
        setGenre(e.target.value);
    }

    const handleRating=(e)=>{
        setRating(e.target.value);
    }

    let lower,upper;
    if(rating==='Ok'){
        lower='6';
        upper='8';
    }else if(rating==='Good'){
        lower='8';
        upper='10';
    }else if(rating==='Bad'){
        lower='0';
        upper='6'
    }else{
        lower='0';
        upper='10';
    }
    console.log("Checkout rating");
    console.log(lower);
    console.log(upper);
    filteredMovies=filteredMovies.filter(movie=> movie.genre.toLowerCase()===genre.toLowerCase() || genre.toLowerCase()==="all");
    filteredMovies=filteredMovies.filter(movie=>Number(movie.rating)>=Number(lower) && Number(movie.rating)<=Number(upper));
    


    return (
        <div>
        <input 
        type="text" 
        className="search-input" 
        placeholder="Search movies...." 
        value={searchItem} 
        onChange={handleSearchItem}
        />

        <div className='filter-bar'>
            <div className='filter-slot'>
                <label className='Genre'>Genre</label>
                <select value={genre} onChange={handleGenre} className='filter-dropdown'>
                    <option>All</option>
                    <option>Fantasy</option>
                    <option>Action</option>
                    <option>Horror</option>
                    <option>Drama</option>
                </select>
            </div>
            <div className='filter-slot'>
                <label className='Rating'>Rating</label>
                <select value={rating} onChange={handleRating} className='filter-dropdown'>
                    <option>All</option>
                    <option>Good</option>
                    <option>Ok</option>
                    <option>Bad</option>
                </select>
            </div>
        </div>
        <div className="movies-grid">
        {
            filteredMovies.map(movie=>
            (
                <MovieCard key={movie.id} movie={movie} isWatchListed={watchlist.includes(movie.id)} toggleWatchlist={toggleWatchlist}></MovieCard>
            )
            )
        }
        </div>
        </div>
    );
}