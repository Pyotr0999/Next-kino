"use client";
import { useState, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import MoviesHorror from "./Horror";
import Link from "next/link";

const api_key = "api_key=9b702a6b89b0278738dab62417267c49";
const img_url = "https://image.tmdb.org/t/p/w500";

function getRatingColor(rating: number): string {
  if (rating < 3) return "bg-red-600";
  if (rating < 6) return "bg-orange-500";
  return "bg-green-600";
}

export default function Movies({ query }: { query: string }) {
  const [movies, setMovies] = useState<any[]>([]);

  useEffect(() => {
    let url = query
      ? `https://api.themoviedb.org/3/search/movie?${api_key}&query=${query}`
      : `https://api.themoviedb.org/3/movie/popular?${api_key}`;

    fetch(url)
      .then((response) => response.json())
      .then((data) => setMovies(data.results))
  }, [query]);

  return (
    <div className="px-4">
      <h2 className="text-2xl font-bold pb-[4px]">Populyar Movies</h2>
      <Swiper spaceBetween={20} slidesPerView={2} breakpoints={{
        640: { slidesPerView: 2 },
        768: { slidesPerView: 3 },
        1024: { slidesPerView: 5 },
      }}>
        {movies.map((movie) => (
          <SwiperSlide key={movie.id}>
  <Link href={`/single/${movie.id}`}>
    <div className="rounded-lg shadow-lg overflow-hidden w-[250px] h-[400px] cursor-pointer">
      <img
        src={`${img_url}${movie.poster_path}`}
        alt={movie.title}
        className="w-[250px] h-[300px]"
      />
      <div className="">
        <h3 className="text-md font-semibold ">{movie.title}</h3>
        <div className={`mt-2 inline-block px-4 py-1 rounded-full text-white text-sm ${getRatingColor(movie.vote_average)}`}>
            Rating: {movie.vote_average.toFixed(1)}
          </div>
      </div>
    </div>
  </Link>
</SwiperSlide>
        ))}
      </Swiper>
      <MoviesHorror/>
    </div>
  );
}
