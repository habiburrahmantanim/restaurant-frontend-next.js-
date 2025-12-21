import React from "react";
import Image from "next/image";
import Link from "next/link";

const LoginPage = () => {
  return (
    <div className="p-4 h-[calc(100vh-6rem)] md:h-[calc(100vh-9rem)] flex items-center justify-center">
      {/* box */}
      <div className="w-full md:w-[80%] h-full md:h-[70%] shadow-2xl rounded-md flex flex-col md:flex-row overflow-hidden lg:w-[60%] 2xl:w-1/2">
        {/* image container */}
        <div className="relative h-1/3 md:h-full w-full md:w-1/2">
          <Image
            src="/loginBg.png"
            alt="Login background"
            fill
            className="object-cover"
            priority
          />
        </div>

        {/* form container */}
        <div className="flex flex-col p-10 gap-6 md:w-1/2 justify-center">
          <h1 className="text-3xl font-bold">Welcome</h1>
          <p className="text-sm text-gray-600">
            Log into your account or create one using socials
          </p>

          <form className="flex flex-col gap-4">
            <input
              type="text"
              placeholder="email"
              className="ring-1 ring-red-500 rounded-md px-4 py-2"
            />
            <input
              type="password"
              placeholder="password"
              className="ring-1 ring-red-500 rounded-md px-4 py-2"
            />
            <button className="bg-red-500 text-white rounded-md px-4 py-2">
              Login
            </button>
          </form>
          
          <button className="flex items-center gap-4 ring-1 ring-red-500 rounded-md px-4 py-2">
            <Image src="/google.png" alt="Google" width={32} height={32} />
            <span>Sign in with Google</span>
          </button>

          <button className="flex items-center gap-4 ring-1 ring-blue-500 rounded-md px-4 py-2">
            <Image src="/facebook.png" alt="Facebook" width={32} height={32} />
            <span>Sign in with Facebook</span>
          </button>

          <p className="text-sm">
            Have a problem?
            <Link href="/" className="underline hover:text-red-500 ml-1">
              Contact us
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
