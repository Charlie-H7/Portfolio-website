"use client";

import { useState } from "react";
import Image from "next/image";

const images = [
  "/aboutMe/photoshop/Indoor_league.png",
  "/aboutMe/photoshop/Indoor_league.png",
  "/aboutMe/photoshop/Indoor_league.png",
  "/aboutMe/photoshop/Indoor_league.png",
  "/aboutMe/photoshop/Indoor_league.png",
];

export default function Gallery() {
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <>
      {/* Grid */}
      <div className="grid grid-cols-2 gap-4">
        {images.map((src, i) => (
          <button
            key={i}
            onClick={() => setSelected(src)}
            className="overflow-hidden rounded-lg"
          >
            <div className="relative w-full h-32">
              <Image
                src={src}
                alt=""
                fill
                className="object-cover"
              />
            </div>
          </button>
        ))}
      </div>

      {/* Modal */}
      {selected && (
        <div
          className="fixed inset-0 bg-black/80 flex items-center justify-center z-50"
          onClick={() => setSelected(null)}
        >
          <img
            src={selected}
            className="max-w-[90%] max-h-[90%] rounded-lg"
          />
        </div>
      )}
    </>
  );
}

/*
Note, perhaps there is like a way to add like a thing to like the component where I can fetch like different images via route or some shit depending on wether like I need it for games; i.e. templatized data points or some shit like that man
*/