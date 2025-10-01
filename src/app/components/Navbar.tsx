"use client";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import NavLink from "./NavLink";
import {
  Bars3Icon,
  XMarkIcon,
  SunIcon,
  MoonIcon,
} from "@heroicons/react/24/solid";
import MenuOverlay from "./MenuOverLay";

const navLinks = [
  { title: "About", path: "#about" },
  { title: "Experience", path: "#experience" },
  { title: "Skills", path: "#skills" },
  { title: "Projects", path: "#projects" },
  { title: "Contact", path: "#contact" },
];

const Navbar = () => {
  const [navbarOpen, setNavbarOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const html = document.documentElement;
    const savedTheme = localStorage.getItem("theme");

    if (savedTheme === "dark") {
      html.classList.add("dark");
      setDarkMode(true);
    } else if (savedTheme === "light") {
      html.classList.remove("dark");
      setDarkMode(false);
    } else {
      if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
        html.classList.add("dark");
        setDarkMode(true);
      }
    }
  }, []);

  const toggleDarkMode = () => {
    const html = document.documentElement;
    if (html.classList.contains("dark")) {
      html.classList.remove("dark");
      localStorage.setItem("theme", "light");
      setDarkMode(false);
    } else {
      html.classList.add("dark");
      localStorage.setItem("theme", "dark");
      setDarkMode(true);
    }
  };
  return (
    <nav
      className={`fixed w-full top-0 left-0 z-10 border-b transition-colors duration-300
        ${
          darkMode
            ? "bg-[#121212] border-gray-700"
            : "bg-gray-100 border-gray-200"
        }
      `}
    >
      <div className="flex container lg:py-4 flex-wrap items-center justify-between mx-auto px-4 py-2">
        <Link
          href={"/"}
          className={`text-2xl md:text-5xl font-semibold transition-colors duration-300 ${
            darkMode ? "text-white" : "text-gray-900"
          }`}
        >
          Z.H
        </Link>
        <div className="mobile-menu md:hidden flex gap-2">
          {!navbarOpen ? (
            <button
              onClick={() => setNavbarOpen(true)}
              className={`flex items-center px-3 py-2 border rounded transition-colors duration-300 ${
                darkMode
                  ? "border-gray-400 text-gray-200 hover:text-white hover:border-white"
                  : "border-gray-300 text-gray-800 hover:text-gray-900 hover:border-gray-500"
              }`}
            >
              <Bars3Icon className="h-5 w-5" />
            </button>
          ) : (
            <button
              onClick={() => setNavbarOpen(false)}
              className={`flex items-center px-3 py-2 border rounded transition-colors duration-300 ${
                darkMode
                  ? "border-gray-400 text-gray-200 hover:text-white hover:border-white"
                  : "border-gray-300 text-gray-800 hover:text-gray-900 hover:border-gray-500"
              }`}
            >
              <XMarkIcon className="h-5 w-5" />
            </button>
          )}
          <button
            onClick={toggleDarkMode}
            className="p-2 rounded hover:bg-gray-200 dark:hover:bg-gray-700 transition"
          >
            {darkMode ? (
              <SunIcon className="h-5 w-5 text-yellow-400" />
            ) : (
              <MoonIcon className="h-5 w-5 text-gray-800" />
            )}
          </button>
        </div>
        <div className="hidden md:flex md:items-center md:space-x-6">
          {navLinks.map((link, index) => (
            <NavLink
              key={index}
              href={link.path}
              title={link.title}
              darkMode={darkMode}
            />
          ))}
          <button
            onClick={toggleDarkMode}
            className="p-2 rounded hover:bg-gray-200 dark:hover:bg-gray-700 transition"
          >
            {darkMode ? (
              <SunIcon className="h-5 w-5 text-yellow-400" />
            ) : (
              <MoonIcon className="h-5 w-5 text-gray-800" />
            )}
          </button>
        </div>
      </div>

      {navbarOpen ? <MenuOverlay links={navLinks} darkMode={darkMode} /> : null}
    </nav>
  );
};

export default Navbar;
