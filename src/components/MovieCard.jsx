import React from "react";
import Poster from "./Poster";
import Tag from "./Tag";
import "./MovieCard.css";

const MovieCard = ({ title, genre, posterUrl, rating }) => {
    return (
        <>
            <div className="movie-card">
                <Poster src={posterUrl} alt={title} size="medium" />
                <div className="movie-info">
                    <h3>{title}</h3>
                    <Tag label={genre} color="#3498db" />
                    <p>Rating: {rating}</p>
                    {rating >= 8 && <Tag label="Recommended" color="#27ae60" />}
                </div>
            </div>
        </>

    );
};



export default MovieCard;
