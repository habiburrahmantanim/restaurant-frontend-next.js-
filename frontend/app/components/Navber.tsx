import Link from "next/link";
import Image from "next/image";
import Menu from "./Menu";
import React from "react";
import CartIcon from "./CartIcon";

const user = false;

const Navber = () => {
  return (
    <div className="h-12 text-red-500 p-4 flex items-center justify-center relative border-b-2 border-red-500 uppercase md:h-18">
      {/* Desktop Menu - LEFT */}
      <div className="hidden md:flex gap-4 absolute left-4 flex-1 items-center lg:px-20 xl:px-40">
        <Link href="/">Home</Link>
        <Link href="/menu">Menu</Link>
        <Link href="/contact">Contact</Link>
      </div>

      {/* Logo - CENTER */}
      <div className="absolute left-1/2 transform -translate-x-1/2 text-2xl md:text-3xl lg:text-4xl font-bold">
        <Link href="/">fastfood</Link>
      </div>

      {/* Mobile Menu */}
      <div className="md:hidden absolute left-4">
        <menu />
      </div>

      {/* RIGHT LINKS - DESKTOP */}
      <div className="hidden md:flex gap-4 items-center justify-end right-4 flex-1 lg:px-10 xl:px-20">
        <div className="md:absolute bottom-20 right-5 lg:static flex items-center gap-2 cursor-pointer bg-orange-300 px-1 py-0.5 rounded">
          <Image src="/phone.png" alt="Phone icon" width={20} height={20} />
          <span>+123 456 7890</span>
        </div>
        <CartIcon />
        {user ? (
          <Link href="/profile">Profile</Link>
        ) : (
          <Link href="/login">Login</Link>
        )}
      </div>
    </div>
  );
};

export default Navber;
