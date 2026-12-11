import React from "react";
import MovieCard from "./MovieCard";
import "./App.css";

function App() {
  let movies = [
    {
      rank: 1,
      title: "Thor: Love and Thunder",
      subtitle: "Marvel Studios",
      poster: "https://image.tmdb.org/t/p/w500/pIkRyD18kl4FhoCNQuWxWu5cBLM.jpg",
    },
    {
      rank: 2,
      title: "Spider-Man: Brand New Day",
      subtitle: "Marvel Studios",
      poster: "https://image.tmdb.org/t/p/w500/1g0dhYtq4irTY1GPXvft6k4YLjm.jpg",
    },
    {
      rank: 3,
      title: "Iron Man 3",
      subtitle: "Marvel Studios",
      poster: "https://image.tmdb.org/t/p/w500/qhPtAc1TKbMPqNvcdXSOn9Bn7hZ.jpg",
    },
    {
      rank: 4,
      title: "Adhurs",
      subtitle: "Jr. NTR",
      poster: "https://lyricalwoods.com/wp-content/uploads/2020/12/Adhurs-Movie-Brahmanandam-Scene-Meme-Template-1024x1024.jpg",
    },
    {
      rank: 5,
      title: "Jaffa",
      subtitle: "Brahmanandam",
      poster: "https://tse1.mm.bing.net/th/id/OIP.lmZXpbNI9B7hB3BAPr8dVwHaGk?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
    },
    {
      rank: 6,
      title: "Race Gurram",
      subtitle: "Allu Arjun",
      poster: "https://th.bing.com/th/id/OIP.ELEMITiSTAabfXR3yODDWAHaFj?w=237&h=190&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
    },
  ];

  return (
    <div className="main">
      <h1 className="heading">Top 6 Movies</h1>
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "24px" }}>
        {movies.map((movie) => (
          <MovieCard
            key={movie.rank}
            rank={movie.rank}
            title={movie.title}
            subtitle={movie.subtitle}
            poster={movie.poster}
          />
        ))}
      </div>
    </div>
  );
}

export default App;