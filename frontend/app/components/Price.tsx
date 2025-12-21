"use client";

import React, { useEffect, useState } from "react";

type Props = {
  price: number;
  id: number;
  options?: { title: string; additionalPrice: number }[];
};

const Price = ({ price, id, options }: Props) => {
  const [quantity, setQuantity] = useState(1);
  const [selected, setSelected] = useState(0);
  const [total, setTotal] = useState(price);

  // update total when option or quantity changes
  useEffect(() => {
    const optionPrice = options?.[selected]?.additionalPrice || 0;
    setTotal((price + optionPrice) * quantity);
  }, [price, selected, quantity, options]);

  return (
    <div className="flex flex-col gap-6">
      {/* price */}
      <h2 className="font-bold text-2xl">${total.toFixed(2)}</h2>

      {/* options */}
      {options && (
        <div className="flex gap-4">
          {options.map((option, index) => (
            <button
              key={option.title}
              className={`min-w-20 p-2 rounded-md ring-1 ring-red-500
                ${
                  selected === index
                    ? "bg-red-500 text-white"
                    : "bg-white text-red-500"
                }`}
              onClick={() => setSelected(index)}
            >
              {option.title}
            </button>
          ))}
        </div>
      )}

      {/* quantity + add */}
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center justify-between w-full p-3 ring-1 ring-red-500 rounded-md">
          <span>Quantity</span>
          <div className="flex items-center gap-4">
            <button
              onClick={() => setQuantity((prev) => (prev > 1 ? prev - 1 : 1))}
            >
              {"<"}
            </button>

            <span>{quantity}</span>

            <button
              onClick={() => setQuantity((prev) => (prev < 9 ? prev + 1 : 9))}
            >
              {">"}
            </button>
          </div>
        </div>

        <button className="uppercase h-12 px-6 font-bold bg-red-500 text-white rounded-md ring-1 ring-red-500">
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default Price;
