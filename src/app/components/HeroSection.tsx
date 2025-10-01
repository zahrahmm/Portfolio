"use client";
// import React, { useEffect } from "react";
import { TypeAnimation } from "react-type-animation";
import { motion } from "framer-motion";
import Link from "next/link";

const HeroSection = () => {
  // const [darkMode, setDarkMode] = useState(false);

  // useEffect(() => {
  //   setDarkMode(document.documentElement.classList.contains("dark"));
  //   // اینجا یه listener میتونی اضافه کنی اگر بخوای به تغییر کلاس واکنش بده
  // }, []);

  return (
    <section className="lg:py-16 dark:bg-amber-400">
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="col-span-8 place-self-center text-center sm:text-left justify-self-start "
        >
          <h1 className="text-white mb-4 text-3xl lg:text-5xl lg:leading-normal font-extrabold min-h-[5rem]">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600 ">
              Hello, I&apos;m{" "}
            </span>
            <br />
            <span className="">
              <TypeAnimation
                sequence={[
                  "Zahra 👋",
                  1500,
                  "Zahra Homami",
                  1500,
                  "Front-End Developer 💻",
                  1500,
                  "React & Next.js Lover 🚀",
                  1500,
                ]}
                wrapper="span"
                speed={50}
                repeat={Infinity}
              />
            </span>
          </h1>
          <p className="text-[#ADB7BE] text-base sm:text-lg mb-6 lg:text-xl">
            I build interactive and modern web applications with a focus on
            responsive design, user experience, and clean code.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              href="/#contact"
              className="px-6 py-3 w-full sm:w-fit rounded-full bg-gradient-to-br from-purple-600 to-pink-600  hover:bg-slate-200 text-white text-center transition-all duration-300"
            >
              Hire Me
            </Link>
            <Link
              href="/"
              className="px-6 py-3 w-full sm:w-fit rounded-full bg-gradient-to-br from-purple-600 to-pink-600  hover:bg-slate-800 text-white text-center transition-all duration-300"
            >
              Download CV
            </Link>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="col-span-4 place-self-center mt-4 lg:mt-0"
        >
          <div className="rounded-full bg-[#181818] w-[250px] h-[250px] lg:w-[400px] lg:h-[400px] relative ">
            {/* تصویر گرد می‌تونه اینجا قرار بگیره */}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
