import React from "react";
import MovieCard from "./components/moviecard.jsx";

function App() {
  return (
    <div className="container">
      <h1>🎬 Movie Recommendation Cards</h1>

      <MovieCard
        title="Jana nayagan"
        genre="Action"
        rating="8.5"
        poster="https://cdn.district.in/movies-assets/images/cinema/jana--6c8caf60-dbdd-11f0-a680-332b345d0f23.jpg"
      />

      <MovieCard
        title="Jailer"
        genre="Action"
        rating="8.8"
        poster="https://m.media-amazon.com/images/M/MV5BMjE5MzhjYmItMGFjNC00ODIxLWJkNjktYWMxYTU0ZTM3NGYzXkEyXkFqcGc@._V1_.jpg"
      />

      <MovieCard
        title="Dark devil"
        genre="Horror"
        rating="9.5"
        poster="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQYbFSxVLij3qMqV6rFw979_32Gl5WX4KXWuNe2nzkQw5ypAkeFbiVRvaeA&s=1024"
      />
      <MovieCard
        title="The Godfather"
        genre="Crime"
        rating="9.2"
        poster="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRg8ZBBUbkiDl8y-uQAt8OyUKjcUXnhMvEnMqGL7F_ebw&s=10"
      />
    </div>
  );
}

export default App;
