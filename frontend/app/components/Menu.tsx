'use client'
import React, { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import CartIcon from './CartIcon'


const links = [
    {id: 1, title: 'Home', url: '/'},
    { id: 2, title: 'Menu', url: '/menu' },
    { id: 3, title: 'About', url: '/about' },
    { id: 4, title: 'Contact', url: '/contact' },
]

const Menu = () => {
    const [open, setOpen] = useState(false);
    
  
  //temorary data
  const user = false
    return (
      <div className="">
        {/* Mobile Menu Button */}
        <div className=":hidden absolute left-4">
          {!open ? (
            <Image
              src="/open.png"
              alt=""
              width={20}
              height={20}
              style={{ cursor: "pointer" }}
              onClick={() => setOpen(true)}
            />
          ) : (
            <Image
              src="/close.png"
              alt=""
              width={20}
              height={20}
              style={{ cursor: "pointer" }}
              onClick={() => setOpen(false)}
            />
          )}

          {open && (
            <div className="bg-red-500 text-white absolute left-0 top-24 h-[calc(100vh-6rem)] w-full flex flex-col gap-2 items-center justify-center text-3xl z-10">
              {links.map((item) => (
                <Link
                  href={item.url}
                  key={item.id}
                  onClick={() => setOpen(false)}
                >
                  {item.title}
                </Link>
              ))}
              <Link
                href={user ? "/logout" : "/login"}
                onClick={() => setOpen(false)}
              >
                {user ? "Logout" : "Login"}
              </Link>
              <Link href="/cart" onClick={() => setOpen(false)}>
                <CartIcon />
              </Link>
            </div>
          )}
        </div>

        {/* Desktop Menu */}
        <div className="">
          {links.map((item) => (
            <Link href={item.url} key={item.id}>
              {item.title}
            </Link>
          ))}
          <Link href={user ? "/logout" : "/login"}>
            {user ? "Logout" : "Login"}
          </Link>
          <Link href="/cart">
            <CartIcon />
          </Link>
        </div>
      </div>
    );
}

export default Menu