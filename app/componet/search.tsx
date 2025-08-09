"use client";
import { useState } from "react";
import Movies from "./Movies";

export default function SearchWithMovies() {
  const [searchQuery, setSearchQuery] = useState<string>("");

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
  };

  return (
    <div>
      <div className="p-4 flex justify-center">
        <input
          type="text"
          value={searchQuery}
          onChange={handleSearchChange}
          placeholder="Search"
          className="mb-4 p-2 border rounded-lg w-[500px] h-[30px]"
        />
      </div>

      <Movies query={searchQuery} />
    </div>
  );
}
