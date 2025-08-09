"use client";
import { useState, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import Link from "next/link";
import Multikner from "./Multik";
function getRatingColor(rating: number): string {
  if (rating < 3) return "bg-red-600";
  if (rating < 6) return "bg-orange-500";
  return "bg-green-600";
}

const api_key = "api_key=9b702a6b89b0278738dab62417267c49";
const img_url = "https://image.tmdb.org/t/p/w500";

export default function MoviesHorror() {
  const [popularMovies, setPopularMovies] = useState<any[]>([]);
  const [horrorMovies, setHorrorMovies] = useState<any[]>([]);

  useEffect(() => {
    fetch(`https://api.themoviedb.org/3/movie/popular?${api_key}&page=1`)
      .then((res) => res.json())
      .then((data) => {
        setPopularMovies(data.results);
        const horrors = data.results.filter((movie: any) =>
          movie.genre_ids.includes(27)
        );
        setHorrorMovies(horrors);
      })
      .catch((err) => console.error("Popular fetch error:", err));
  }, []);

  return (
    
    <div className="">
      <h2 className="text-2xl font-bold mt-10 mb-2">Horror Movies</h2>
      <Swiper
        spaceBetween={20}
        slidesPerView={2}
        breakpoints={{
          640: { slidesPerView: 2 },
          768: { slidesPerView: 3 },
          1024: { slidesPerView: 4 },
        }}
      >
        {horrorMovies.length > 0 ? (
          horrorMovies.map((movie) => (
            <SwiperSlide key={movie.id}>
              <MovieCard movie={movie} />
            </SwiperSlide>
          ))
        ) : (
          <p>No horror movies found.</p>
        )}
      </Swiper>
    </div>
  );
}

function MovieCard({ movie }: { movie: any }) {
  return (
        <div className="">

  <Link href={`/single/${movie.id}`}>
      <div className="rounded-lg shadow-lg overflow-hidden">
        <img
          src={`${img_url}${movie.poster_path}`}
          alt={movie.title}
          className="w-[250px] h-[350px]"
        />
        <div className="p-4">
          <h3 className="text-md font-semibold">{movie.title}</h3>
          <div className={`mt-2 inline-block px-4 py-1 rounded-full text-white text-sm ${getRatingColor(movie.vote_average)}`}>
            Rating: {movie.vote_average.toFixed(1)}
          </div>
        </div>
      </div>
        </Link>
        <Multikner/>
        </div>
  );
}
