"use client";

import Image from "next/image";
import { House, ArrowBigUp } from "lucide-react";
import Link from "next/link";

export default function Home() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  return (
    <>
      <div className="px-4 py-5 md:px-9 md:py-5 lg:max-w-4/5 lg:mx-auto ">
        {/* Navbar */}
        <nav className="bg-background fixed z-50 top-0 left-0 w-full px-4 pt-6 pb-4 flex justify-between">
          <div className="flex gap-1 items-center">
            <House />
            <Link
              href="/"
              className="text-lg md:text-2xl lg:text-3xl hover:text-blue-300"
            >
              HOME
            </Link>
          </div>
          <div className="flex gap-8 md:gap-8">
            <Link
              href="/about"
              className="text-lg md:text-2xl lg:text-3xl hover:text-blue-300"
            >
              ABOUT
            </Link>
            <a
              href="#footer"
              className="text-lg md:text-2xl lg:text-3xl hover:text-blue-300"
            >
              CONTACT
            </a>
          </div>
        </nav>

        {/* Header */}
        <header className="pt-32 flex flex-col gap-12 md:gap-16 text-center">
          <div className="text-5xl md:text-8xl lg:text-9xl">
            <h1>DAILY DAIRY</h1>
          </div>
          <div className="py-10 border-t-2">
            <h4 className="uppercase text-base md:text-xl lg:text-4xl">
              Dive into my collection — A milk cap a day, every day.
            </h4>
          </div>
        </header>

        {/* Main */}
        <main className="text-center">
          {/* Row 1 */}
          <div className="flex flex-col md:flex-row w-full">
            {/* Item 1 */}
            <div className="py-12 border flex flex-col justify-center items-center md:w-1/2 hover:bg-blue-300/20 group">
              <div className="px-14 py-5 w-full max-w-[521px]">
                <a href="#">
                  <Image
                    className="w-full h-auto group-hover:-rotate-20"
                    src="/image.svg"
                    width={521}
                    height={525}
                    alt="bottle cap"
                    loading="eager"
                  />
                </a>
              </div>
              <div className="px-16 py-7 text-xs">
                <p className="mb-5 text-xs md:text-sm">ITEM: 01</p>
                <div className="text-xs md:text-sm">
                  <p>JF MURRAY RAW MILK, CIRCA 1940S</p>
                  <p>GOOD. SOME FADING AND MINOR EDGE WEAR</p>
                </div>
              </div>
            </div>

            {/* Item 2 */}
            <div className="py-12 border flex flex-col justify-center items-center md:w-1/2 hover:bg-blue-300/20 group">
              <div className="px-14 py-5 w-full max-w-[521px]">
                <a href="#">
                  <Image
                    className="w-full h-auto group-hover:-rotate-20"
                    src="/image2.svg"
                    width={521}
                    height={525}
                    alt="bottle cap"
                    loading="eager"
                  />
                </a>
              </div>
              <div className="px-16 py-7 text-xs">
                <p className="mb-5 text-xs md:text-sm">ITEM: 02</p>
                <div className="text-xs md:text-sm">
                  <p>Bush's Pasteurized Milk, Circa 1950s</p>
                  <p>Very Good, slight discoloration, clean surface</p>
                </div>
              </div>
            </div>
          </div>

          {/* Row 2 */}
          <div className="flex flex-col md:flex-row w-full">
            {/* Item 1 */}
            <div className="py-12 border flex flex-col justify-center items-center md:w-1/2 hover:bg-blue-300/20 group">
              <div className="px-14 py-5 w-full max-w-[521px]">
                <a href="#">
                  <Image
                    className="w-full h-auto group-hover:-rotate-20"
                    src="/image3.svg"
                    width={521}
                    height={525}
                    alt="bottle cap"
                    loading="eager"
                  />
                </a>
              </div>
              <div className="px-16 py-7 text-xs">
                <p className="mb-5 text-xs md:text-sm">ITEM: 03</p>
                <div className="text-xs md:text-sm">
                  <p>Belfry Farm Raw Jersey Milk, Circa 1930s</p>
                  <p>Fair, noticeable wear, some staining</p>
                </div>
              </div>
            </div>

            {/* Item 2 */}
            <div className="py-12 border flex flex-col justify-center items-center md:w-1/2 hover:bg-blue-300/20 group">
              <div className="px-14 py-5 w-full max-w-[521px]">
                <a href="#">
                  <Image
                    className="w-full h-auto group-hover:-rotate-20"
                    src="/image4.svg"
                    width={521}
                    height={525}
                    alt="bottle cap"
                    loading="eager"
                  />
                </a>
              </div>
              <div className="px-16 py-7 text-xs">
                <p className="mb-5 text-xs md:text-sm">ITEM: 04</p>
                <div className="text-xs md:text-sm">
                  <p>Homogenized Milk - Pasteurized, Circa 1960s </p>
                  <p>Excellent, vibrant colors, minimal wear</p>
                </div>
              </div>
            </div>
          </div>

          {/* Row 3 */}
          <div className="flex flex-col md:flex-row w-full">
            {/* Item 1 */}
            <div className="py-12 border flex flex-col justify-center items-center md:w-1/2 hover:bg-blue-300/20 group">
              <div className="px-14 py-5 w-full max-w-[521px]">
                <a href="#">
                  <Image
                    className="w-full h-auto group-hover:-rotate-20"
                    src="/image5.svg"
                    width={521}
                    height={525}
                    alt="bottle cap"
                    loading="eager"
                  />
                </a>
              </div>
              <div className="px-16 py-7 text-xs">
                <p className="mb-5 text-xs md:text-sm">ITEM: 05</p>
                <div className="text-xs md:text-sm">
                  <p>Bush's Pasteurized Milk, Circa 1950</p>
                  <p>Good, some fading and minor edge wear</p>
                </div>
              </div>
            </div>
            {/* Item 2 */}
            <div className="py-12 border flex flex-col justify-center items-center md:w-1/2 hover:bg-blue-300/20 group">
              <div className="px-14 py-5 w-full max-w-[521px]">
                <a href="#">
                  <Image
                    className="w-full h-auto group-hover:-rotate-20"
                    src="/image6.svg"
                    width={521}
                    height={525}
                    alt="bottle cap"
                    loading="eager"
                  />
                </a>
              </div>
              <div className="px-16 py-7 text-xs">
                <p className="mb-5 text-xs md:text-sm">ITEM: 06</p>
                <div className="text-xs md:text-sm">
                  <p>
                    Drink More Milk - For Health and Prosperity, Circa 1950s
                  </p>
                  <p>Good, some fading and minor edge wear</p>
                </div>
              </div>
            </div>
          </div>

          {/* Row 4 */}
          <div className="flex flex-col md:flex-row w-full">
            {/* Item 1 */}
            <div className="py-12 border flex flex-col justify-center items-center md:w-1/2 hover:bg-blue-300/20 group">
              <div className="px-14 py-5 w-full max-w-[521px]">
                <a href="#">
                  <Image
                    className="w-full h-auto group-hover:-rotate-20"
                    src="/image7.svg"
                    width={521}
                    height={525}
                    alt="bottle cap"
                    loading="eager"
                  />
                </a>
              </div>
              <div className="px-16 py-7 text-xs">
                <p className="mb-5 text-xs md:text-sm">ITEM: 07</p>
                <div className="text-xs md:text-sm">
                  <p>Cloverleaf Dairy Vitamin D Milk, Circa 1940s</p>
                  <p>Very Good, clean surface, slight edge wear</p>
                </div>
              </div>
            </div>
            {/* Item 2 */}
            <div className="py-12 border flex flex-col justify-center items-center md:w-1/2 hover:bg-blue-300/20 group">
              <div className="px-14 py-5 w-full max-w-[521px]">
                <a href="#">
                  <Image
                    className="w-full h-auto group-hover:-rotate-20"
                    src="/image8.svg"
                    width={521}
                    height={525}
                    alt="bottle cap"
                    loading="eager"
                  />
                </a>
              </div>
              <div className="px-16 py-7 text-xs">
                <p className="mb-5 text-xs md:text-sm">ITEM: 08</p>
                <div className="text-xs md:text-sm">
                  <p>Carson Dairy Raw Milk, Circa 1950s</p>
                  <p>Fair, significant surface wear, some discoloration</p>
                </div>
              </div>
            </div>
          </div>

          {/* Row 5 */}
          <div className="flex flex-col md:flex-row w-full">
            {/* Item 1 */}
            <div className="py-12 border flex flex-col justify-center items-center md:w-1/2 hover:bg-blue-300/20 group">
              <div className="px-14 py-5 w-full max-w-[521px]">
                <a href="#">
                  <Image
                    className="w-full h-auto group-hover:-rotate-20"
                    src="/image9.svg"
                    width={521}
                    height={525}
                    alt="bottle cap"
                    loading="eager"
                  />
                </a>
              </div>
              <div className="px-16 py-7 text-xs">
                <p className="mb-5 text-xs md:text-sm">ITEM: 09</p>
                <div className="text-xs md:text-sm">
                  <p>R.L. Perkins Heavy Cream, Circa 1940s</p>
                  <p>Good, some fading and minor edge wear</p>
                </div>
              </div>
            </div>
            {/* Item 2 */}
            <div className="py-12 border flex flex-col justify-center items-center md:w-1/2 hover:bg-blue-300/20 group">
              <div className="px-14 py-5 w-full max-w-[521px]">
                <a href="#">
                  <Image
                    className="w-full h-auto group-hover:-rotate-20"
                    src="/image10.svg"
                    width={521}
                    height={525}
                    alt="bottle cap"
                    loading="eager"
                  />
                </a>
              </div>
              <div className="px-16 py-7 text-xs">
                <p className="mb-5 text-xs md:text-sm">ITEM: 10</p>
                <div className="text-xs md:text-sm">
                  <p>Maple View Whipping Cream, Circa 1945s</p>
                  <p>Very Good, clean surface, slight edge wear</p>
                </div>
              </div>
            </div>
          </div>
        </main>

        {/* Footer */}
        <footer id="footer" className="text-center md:pt-12">
          <div className="py-12 text-lg md:text-3xl lg:text-4xl">
            <h3>MADE BY MADIN</h3>
          </div>
          <div className="text-5xl md:text-8xl lg:text-9xl py-12 flex flex-col gap-2.5">
            <a href="#" className="hover:text-blue-300">
              INSTA
            </a>
            <a href="#" className="hover:text-blue-300">
              TRADEME
            </a>
            <a href="#" className="hover:text-blue-300">
              FACEBOOK
            </a>
            <a href="#" className="hover:text-blue-300">
              EMAIL
            </a>
          </div>
          <div className="text-lg md:text-3xl lg:text-4xl py-12 flex justify-between">
            <h3>DAILY DAIRY</h3>
            <h3>©2025</h3>
          </div>
        </footer>
        <button
          onClick={scrollToTop}
          className="fixed bottom-5 right-5 bg-white p-1 rounded-full hover:scale-125 hover:ease-in-out duration-300"
        >
          <ArrowBigUp className="text-background" />
        </button>
      </div>
    </>
  );
}
