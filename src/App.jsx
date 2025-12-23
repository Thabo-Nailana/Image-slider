import React, { useEffect, useState } from "react";
import { BsArrowLeftCircleFill, BsArrowRightCircleFill } from "react-icons/bs";
const url = "https://picsum.photos/v2/list";
// const url = "https://picsum.photos/v2/list?limit=5";

const App = () => {
  const [index, setIndex] = useState(0);
  const [images, setImages] = useState([]);

  useEffect(() => {
    const fetchImages = async () => {
      const resp = await fetch(url);
      const data = await resp.json();
      setImages(data);
    };
    fetchImages();
  }, []);

  const nextSlide = () => {
    setIndex((index + 1) % images.length);
  };
  const prevSlide = () => {
    setIndex((index - 1 + images.length) % images.length);
  };
  return (
    <section className="min-h-screen flex flex-col items-center justify-center bg-gray-900 text-white">
      <h2 className="text-3xl font-bold mb-6 capitalize">images</h2>
      <div className="relative w-80 md:w-125 h-55 md:h-80 overflow-hidden rounded-xl shadow-lg">
        {images.map((image, i) => {
          const { id, download_url } = image;
          return (
            <div key={id}>
              <img
                className={`absolute top-0 left-0 w-full object-cover transition-opacity duration-500 ${
                  i === index ? "opacity-100" : "opacity-0"
                }`}
                src={download_url}
                alt={download_url}
              />
            </div>
          );
        })}
        <button
          onClick={() => prevSlide()}
          className="absolute left-3 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black p-2 rounded-full cursor-pointer"
        >
          <BsArrowLeftCircleFill size={30} />
        </button>
        <button
          onClick={() => nextSlide()}
          className="absolute right-3 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black p-2 rounded-full cursor-pointer"
        >
          <BsArrowRightCircleFill size={30} />
        </button>
      </div>
    </section>
  );
};

export default App;
