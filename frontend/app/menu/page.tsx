import { menu } from "@/data";
import Link from "next/link";
import React from "react";

const MenuPage = () => {
  return (
    <div className="p-4 lg:px-20 xl:px-40 min-h-[calc(100vh-6rem)] flex flex-col md:flex-row border-8 ">
      {menu.map((category) => (
        <Link
          href={`/menu/${category.slug}`}
          key={category.id}
          className="w-full h-1/3 bg-cover p-8 md:h-1/2"
          style={{
            backgroundImage: `url(${category.img})`,
          }}
        >
          <div className={`text-${category.color} w-1/2 text-center border-4 border-${category.color} p-4 lg:p-8`}>
            <h1 className="font-bold text-3xl uppercase">{category.title}</h1>
            <p className="my-8 text-sm ">{category.desc}</p>
            <button
              className={`hidden xl:block text-${category.color ==="black" ? "white" : "black"} uppercase px-4 py-2 rounded
                bg-${category.color} hover:bg-yellow-300 hover:text-${category.color} transition-all duration-300`}
            >
              Explore
            </button>
          </div>
        </Link>
      ))}
    </div>
  );
};

export default MenuPage;
