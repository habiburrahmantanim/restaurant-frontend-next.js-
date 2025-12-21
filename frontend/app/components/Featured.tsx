import React from "react";
import Image from "next/image";
import { featuredProducts } from "@/data";
import { it } from "node:test";



const Featured = () => {
  return (
    <div className="w-screen overflow-x-scroll text-red-500">
      {/* wrapper for featured */}
      <div className="w-max flex">
        {/* single item */}
      {featuredProducts.map((product) => (
          <div
            key={product.id}
            className="w-screen h-[60vh] flex flex-col items-center justify-around p-4 text-align-center hover:bg-fuchsia-50 transition-all duration-300 md:w-[50vw] xl:w-[33vw] xl:h-[90vh]"
          >
            {/* image container */}
            {product.img && (
              <div className="relative w-full flex-1 hover:rotate-60 transition-all duration-500">
                <Image
                  src={product.img}
                  alt=""
                  fill
                  className="object-contain"
                />
              </div>
            )}
            {/* text container */}
            <div className="flex-1 flex flex-col gap-4 items-center justify-center text-center">
              <h1 className="text-xl font-bold uppercase xl:text-2xl 2xl:text-3xl">{product.title}</h1>
            <p className="p-4 2xl:p-8">{product.desc}</p>
              <span className="font-bold text-xl">${product.price}</span>
              <button className="bg-red-500 text-white rounded-md px-3 py-1.5">Add to Cart</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Featured;
