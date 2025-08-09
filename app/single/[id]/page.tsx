"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

const api_key = "api_key=9b702a6b89b0278738dab62417267c49";
const img_url = "https://image.tmdb.org/t/p/original";
const poster_url = "https://image.tmdb.org/t/p/w500";

function getRatingColor(rating: number): string {
  if (rating < 3) return "bg-red-600";
  if (rating < 6) return "bg-orange-500";
  return "bg-green-600";
}

export default function SinglePage() {
  const { id } = useParams();
  const [movie, setMovie] = useState<any>(null);
  const [cast, setCast] = useState<any[]>([]);

  useEffect(() => {
    if (!id) return;

    fetch(`https://api.themoviedb.org/3/movie/${id}?${api_key}`)
      .then((res) => res.json())
      .then((data) => setMovie(data));

    fetch(`https://api.themoviedb.org/3/movie/${id}/credits?${api_key}`)
      .then((res) => res.json())
      .then((data) => setCast(data.cast.slice(0, 10))); 
  }, [id]);

  if (!movie) return <div className="p-6 text-white">Բեռնվում է...</div>;

  return (
    <div
      className="min-h-screen bg-cover bg-center text-white p-6"
      style={{
        backgroundImage: `url(${img_url}${movie.backdrop_path})`,
      }}
    >
      <div className="flex justify-center gap-[80px] flex-wrap">
        <div className="w-[300px] h-[450px] bg-[#0f0f0fbd] bg-opacity-70 p-6 rounded-lg">
          <img
            src={`${img_url}${movie.poster_path}`}
            alt={movie.title}
            className="w-[250px] h-[400px] rounded"
          />
        </div>

        <div className="bg-[#0f0f0fbd] p-6 rounded-lg max-w-2xl w-[500px]">
          <h1 className="text-4xl font-bold mb-4">{movie.title}</h1>
          <p className="mb-2">{movie.overview}</p>
          <p><strong>Release Date:</strong> {movie.release_date}</p>
          <div className={`mt-2 inline-block px-4 py-1 rounded-full text-white text-sm ${getRatingColor(movie.vote_average)}`}>
            Rating: {movie.vote_average.toFixed(1)}
          </div>
        </div>
      </div>

      <div className="mt-10">
        <h2 className="text-2xl font-semibold mb-4 ">Դերասաններ</h2>
        <div className="flex gap-4 overflow-x-auto ">
          {cast.map((actor) => (
            <div key={actor.id} className="w-[120px] flex-shrink-0 text-center">
              {actor.profile_path ? (
                <img
                  src={`${poster_url}${actor.profile_path}`}
                  alt={actor.name}
                  className="rounded-lg h-[150px] w-[100px] object-cover mx-auto"
                />
              ) : (
                <div className="h-[150px] w-[100px] bg-gray-700 rounded mx-auto flex items-center justify-center">
                  <span className="text-xs">No Image</span>
                </div>
              )}
              <p className="mt-1 text-sm">{actor.name}</p>
              <p className="text-xs text-gray-400">{actor.character}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
