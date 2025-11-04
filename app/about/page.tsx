"use client";

import { House, ArrowBigUp } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform, useSpring } from "motion/react";

export default function About() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const { scrollY } = useScroll();

  const rawRotate = useTransform(scrollY, (y) => (y * 0.3) % 360);

  const rotate = useSpring(rawRotate, {
    stiffness: 40, // lower = smoother, slower
    damping: 20, // higher = less bounce
  });
  return (
    <>
      <div className="px-4 py-5 md:px-9 md:py-5">
        {/* Navbar */}
        <nav className="bg-background z-50 fixed top-0 left-0 w-full px-4 pt-6 pb-4 flex justify-between">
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

        {/* Main */}
        <main className="overflow-hidden relative py-12 flex flex-col gap-12 text-center items-center md:px-12 md:pt-40 md:pb-24 md:gap-10 lg:px-56 lg:py-40 lg:gap-16">
          {/* Milk cap 1 */}
          <motion.div
            style={{ rotate }}
            className="md:hidden px-14 py-5 w-full max-w-[250px]"
          >
            <Image
              className="w-full h-auto rotate-45"
              src="/image4.svg"
              width={521}
              height={525}
              alt="bottle cap"
              loading="eager"
            />
          </motion.div>

          {/* Text 1 */}
          <div className="text-2xl uppercase md:text-5xl lg:text-6xl">
            <h2>
              I've been buying, selling, and trading MILK CAP memorabilia for
              over 35 years, with 20+ years of experience BUYING & SELLING.
            </h2>
          </div>

          {/*  Hidden 3 Milk Caps */}
          <div className="hidden md:flex md:py-5 md:gap-11 lg:hidden">
            <motion.div style={{ rotate }} className="w-full max-w-[521px]">
              <Image
                className="w-full h-auto rotate-45"
                src="/image4.svg"
                width={521}
                height={525}
                alt="bottle cap"
                loading="eager"
              />
            </motion.div>
            <motion.div style={{ rotate }} className="w-full max-w-[521px]">
              <Image
                className="w-full h-auto -rotate-45"
                src="/image3.svg"
                width={521}
                height={525}
                alt="bottle cap"
                loading="eager"
              />
            </motion.div>
            <motion.div style={{ rotate }} className="w-full max-w-[521px]">
              <Image
                className="w-full h-auto rotate-45"
                src="/image9.svg"
                width={521}
                height={525}
                alt="bottle cap"
                loading="eager"
              />
            </motion.div>
          </div>

          {/* Text 2 */}
          <div className="text-2xl uppercase md:text-5xl lg:text-6xl">
            <h2>
              All items are 100% authentic, fairly priced, and honestly
              described using a clear condition scale. I personally handle all
              listings, acquisitions, and shipping.
            </h2>
          </div>

          {/* Milk Cap 2 */}
          <motion.div
            style={{ rotate }}
            className="md:hidden px-14 py-5 w-full max-w-[250px]"
          >
            <a href="#">
              <Image
                className="w-full h-auto -rotate-45"
                src="/image3.svg"
                width={521}
                height={525}
                alt="bottle cap"
                loading="eager"
              />
            </a>
          </motion.div>

          {/* Text 3 */}
          <div className="text-2xl uppercase md:text-5xl lg:text-6xl">
            <h2>
              I'll be adding thousands of items from my personal collection,
              including soda caps, labels, bottles, matchbook covers, and more.
            </h2>
          </div>

          {/* Text 4 */}
          <div className="text-2xl uppercase md:text-5xl lg:text-6xl">
            <h2>
              If my goods and service please you, tell your friends. If not,
              tell me.
              <span className="block mt-12"> Thank you for your support!</span>
            </h2>
          </div>

          {/* Milk Cap 3 */}
          <motion.div
            style={{ rotate }}
            className="md:hidden px-14 py-5 w-full max-w-[250px]"
          >
            <a href="#">
              <Image
                className="w-full h-auto rotate-45"
                src="/image9.svg"
                width={521}
                height={525}
                alt="bottle cap"
                loading="eager"
              />
            </a>
          </motion.div>

          {/* lg visible */}
          <motion.div
            style={{ rotate }}
            className="hidden absolute top-26 left-0 lg:block w-full max-w-[200px]"
          >
            <Image
              className="w-full h-auto rotate-45"
              src="/image4.svg"
              width={521}
              height={525}
              alt="bottle cap"
              loading="eager"
            />
          </motion.div>
          <motion.div
            style={{ rotate }}
            className="hidden absolute top-1/2 right-5 lg:block lg:vi w-full max-w-[200px]"
          >
            <Image
              className="w-full h-auto -rotate-45"
              src="/image3.svg"
              width={521}
              height={525}
              alt="bottle cap"
              loading="eager"
            />
          </motion.div>
          <motion.div
            style={{ rotate }}
            className="hidden absolute bottom-10 left-5 lg:block lg:vi w-full max-w-[200px]"
          >
            <a href="#">
              <Image
                className="w-full h-auto rotate-45"
                src="/image9.svg"
                width={521}
                height={525}
                alt="bottle cap"
                loading="eager"
              />
            </a>
          </motion.div>
        </main>

        {/* Footer */}
        <footer id="footer" className="text-center md:pt-12 border-t-2">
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
