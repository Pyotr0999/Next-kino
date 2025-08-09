import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";

export default function Multikner({ movies = [] }: { movies?: any[] }) {
  return (
    <div className="p-6">
      <h2 className="text-white text-2xl mb-4">Մուլտֆիլմեր</h2>
      <Swiper
        spaceBetween={20}
        slidesPerView={2}
        breakpoints={{
          640: { slidesPerView: 3 },
          768: { slidesPerView: 4 },
          1024: { slidesPerView: 5 },
        }}
      >
        {movies.map((movie, index) => (
          <SwiperSlide key={index}>
            <div className="bg-black text-white rounded p-2">
              <img
                src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                alt={movie.title}
                className="rounded mb-2"
              />
              <h3 className="text-sm font-bold">{movie.title}</h3>
              <p className="text-yellow-400">{movie.price} ֏</p>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
