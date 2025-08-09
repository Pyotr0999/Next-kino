"use client";
import { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import Link from "next/link";

const api_key = "api_key=9b702a6b89b0278738dab62417267c49";
const img_url = "https://image.tmdb.org/t/p/w500";

export default function Money({ query }: { query: string }) {
  const [movies, setMovies] = useState<any[]>([]);

  useEffect(() => {
    let url = query
      ? `https://api.themoviedb.org/3/search/movie?${api_key}&query=${query}`
      : `https://api.themoviedb.org/3/movie/popular?${api_key}`;

    fetch(url)
      .then((res) => res.json())
      .then((data) => {
        const moviesWithPrices = data.results.map((movie: any) => ({
          ...movie,
          price: (Math.random() * 3000 + 1000).toFixed(0), // random գին՝ 1000-4000֏
        }));
        setMovies(moviesWithPrices);
      });
  }, [query]);

  return (
    <div className="px-4">
      <h2 className="text-2xl font-bold pb-2">Populyar Movies</h2>
      <Swiper
        spaceBetween={20}
        slidesPerView={2}
        breakpoints={{
          640: { slidesPerView: 2 },
          768: { slidesPerView: 3 },
          1024: { slidesPerView: 5 },
        }}
      >
        {movies.map((movie) => (
          <SwiperSlide key={movie.id}>
            <Link href={`/single/${movie.id}`}>
              <div className="rounded-lg shadow-lg overflow-hidden w-[250px] h-[430px] bg-[#181818] hover:scale-105 transition">
                <img
                  src={`${img_url}${movie.poster_path}`}
                  alt={movie.title}
                  className="w-full h-[360px] object-cover"
                />
                <div className="p-2 text-white">
                  <h3 className="text-md font-semibold">{movie.title}</h3>
                  <p className="text-sm text-green-400 mt-1">{movie.price} ֏</p>
                </div>
              </div>
            </Link>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
