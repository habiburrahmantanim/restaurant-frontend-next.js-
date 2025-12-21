import React from 'react'
import Image from 'next/image'
import CountDown from './CountDownTimer';


const Offer = () => {
  return (
    <div className="md:bg-[url('/offerBg.png')] md:h-[70vh] h-screen flex flex-col md:flex-row bg-black justify-between">
      {/* text container */}
      <div className="flex-1 flex flex-col justify-center text-center md:text-left items-center md:items-start gap-8 p-8 md:p-20 ">
        <h1 className="text-white text-5xl font-bold xl:text-6xl">
          Delicious Burger & Fries
        </h1>
        <p className="text-white">
          Experience the ultimate indulgence with our mouth-watering burger and
          crispy fries combo. Made with the freshest ingredients, our juicy
          burger is perfectly paired with golden, crunchy fries for a satisfying
          meal that hits the spot every time.
        </p>
        <CountDown />
        <button className="bg-red-500 text-white px-6 py-3 rounded font-semibold hover:bg-yellow-300 hover:text-black transition">
          Order Now
        </button>
      </div>
      {/* image container */}
      <div className="flex-1 relative w-full">
        <Image src="/offerProduct.png" alt="" fill className="object-contain" />
      </div>
    </div>
  );
}

export default Offer
