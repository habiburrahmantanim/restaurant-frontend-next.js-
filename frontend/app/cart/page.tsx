import React from "react";
import Image from "next/image";

const CartPage = () => (
  <div className="h-[calc(100vh-6rem)] md:h-[calc(100vh-9rem)] flex flex-col text-red-500 lg:flex-row p-10">
    {/* Product container */}
    <div className="h-1/2 p-4 flex flex-col justify-center overflow-scroll lg:h-full lg:w-2/3 2xl:w-1/2 lg:px-20 xl:px-40">
      {/* single item */}
      <div className="flex items-center justify-between gap-4 mb-4 ">
        {/* image container */}
        <div className="">
          <Image
            src="/temporary/p1.png"
            alt=""
            width={200}
            height={200}
            className=""
          />
        </div>
        {/* text container */}
        <div className="">
          <h1 className="uppercase text-xl font-bold">sicilian</h1>
          <span className="">Large</span>
        </div>
        <h2 className="font-bold">$79.90</h2>
        <span className="cursor-pointer">X</span>
      </div>
      {/* single item */}
      <div className="flex items-center justify-between gap-4 mb-4 ">
        {/* image container */}
        <div className="">
          <Image
            src="/temporary/p1.png"
            alt=""
            width={200}
            height={200}
            className=""
          />
        </div>
        {/* text container */}
        <div className="">
          <h1 className="uppercase text-xl font-bold">sicilian</h1>
          <span className="">Large</span>
        </div>
        <h2 className="font-bold">$79.90</h2>
        <span className="cursor-pointer">X</span>
      </div>
      {/* single item */}
      <div className="flex items-center justify-between gap-4 mb-4 ">
        {/* image container */}
        <div className="">
          <Image
            src="/temporary/p1.png"
            alt=""
            width={200}
            height={200}
            className=""
          />
        </div>
        {/* text container */}
        <div className="">
          <h1 className="uppercase text-xl font-bold">sicilian</h1>
          <span className="">Large</span>
        </div>
        <h2 className="font-bold">$79.90</h2>
        <span className="cursor-pointer">X</span>
      </div>
    </div>

    {/* payment container */}
    <div className="h-1/2 bg-fuchsia-50 flex flex-col gap-8 p-4 lg:h-full lg:w-1/3 justify-center 2xl:w-1/2 rounded lg:px-20 xl:px-40">
      <div className="flex justify-between">
        <h1>Subtotal(3 items)</h1>
        <span>$79.90</span>
      </div>
      <div className="flex justify-between">
        <h1>Service Charge</h1>
        <span>$0.00</span>
      </div>
      <div className="flex justify-between">
        <h1>Delivery Charge</h1>
        <span className="text-green-500">Free!</span>
      </div>
      <hr className="my-2" />
      <div className="flex justify-between">
        <h1 className="uppercase font-bold">Total(incl.vat)</h1>
        <span className="font-bold">$79.90</span>
      </div>
      <button className="bg-red-500 text-white p-3 rounded-md w-1/2 self-end">
        CHECKOUT
      </button>
    </div>
  </div>
);

export default CartPage;
CartPage;
