import React from "react";

function MovieCard(props) {
  return (
    <div>
      <div className="card">
        <img
          src={props.poster}
          alt={props.title}
        />
        <span className="rank">{props.rank}</span>
        <div className="overlay">
          <h3>{props.title}</h3>
          <p>{props.subtitle}</p>
        </div>
      </div>
    </div>
  );
}

export default MovieCard;