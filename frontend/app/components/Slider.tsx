'use client';
import { useEffect, useState } from 'react'
import React from 'react'
import Image from 'next/image'


const data = [
  {
    id: 1,
    title: "Hot & Cheesy Pizza,Straight from the Oven!",
    image: "/slide1.png",
  },
  {
    id: 2,
    title: "Bite Into Perfection.",
    image: "/slide2.png",
  },
  {
    id: 3,
    title: "Crispy. Crunchy. Addictive.",
    image: "/slide3.jpg",
  },
];

const Slider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  useEffect(()=> {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev) === data.length - 1 ? 0 : prev + 1);
    }, 3000);
    return () => clearInterval(interval);
  }, [])

  return (
    <div className="flex flex-col h-[calc(100vh-6rem)] md:hc-[calc(100vh-9rem)] lg:flex-row bg-fuchsia-50">
      {/* text container */}
      <div className="h-1/2 flex items-center justify-center flex-col gap-8 text-red-500 font-bold lg:h-full lg:w-1/2">
        <h1 className="text-4xl text-center p-4 md:text-6xl xl:text-7xl">
          {data[currentSlide].title}
        </h1>
        <button className="bg-red-500 text-white px-8 py-4 rounded ">
          Order Now
        </button>
      </div>
      {/* image container */}
      <div className="h-1/2 relative lg:h-full lg:w-1/2">
        <Image
          src={data[currentSlide].image}
          alt=""
          fill
          className="w-full h-full object-cover"
        />
      </div>
    </div>
  );
}

export default Slider
