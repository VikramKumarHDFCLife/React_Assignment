import React from "react";
import "./Poster.css";

const Poster = ({ src, alt, size = "medium" }) => {
    return (
        <>
            <div className={`poster poster-${size}`}>
                <img src={src} alt={alt} />
            </div>
        </>
    )
}

export default Poster;
