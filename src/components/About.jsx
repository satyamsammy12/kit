import React from "react";
import logo from "../assets/KITHUB.jpeg";
import { FaGithub, FaFigma } from "react-icons/fa";

const About = () => {
  return (
    <section className="bg-white dark:bg-gray-900">
      <div className="grid max-w-7xl px-4 pt-20 pb-8 mx-auto lg:gap-8 xl:gap-0 lg:py-16 lg:grid-cols-12 lg:pt-28">
        {/* Left Content */}
        <div className="mr-auto place-self-center lg:col-span-7">
          <h1 className="max-w-2xl mb-4 text-4xl font-extrabold leading-none tracking-tight md:text-5xl xl:text-6xl dark:text-white">
            Building digital <br />
            products &amp; brands.
          </h1>

          <p className="max-w-2xl mb-6 font-light text-gray-500 lg:mb-8 md:text-lg lg:text-xl dark:text-gray-400">
            This free and open-source landing page template was built using the
            utility classes from{" "}
            <a
              href="https://tailwindcss.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline"
            >
              Tailwind CSS
            </a>{" "}
            and based on the components from{" "}
            <a
              href="https://flowbite.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline"
            >
              Flowbite Library
            </a>{" "}
            and the{" "}
            <a
              href="https://flowbite.com/blocks/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline"
            >
              Blocks System
            </a>
            .
          </p>

          <div class="flex max-w-xl items-start gap-4 mt-8 bg-gray-900 p-4 rounded-xl border border-gray-200 shadow-sm">
            <img
              src={logo}
              alt="Director"
              class="w-12 h-12 rounded-full object-cover border-2 border-orange-400"
            />
            <p class="text-sm text-gray-50">
              <span class="font-semibold text-white">
                “At KrishnaIThub, we don’t just code solutions—we craft digital
                transformations that empower businesses to thrive in an
                AI-driven world.”
              </span>
              <br />
              <span class="text-orange-500 font-semibold">
                – Krishnaithub &amp; Team
              </span>
            </p>
          </div>
        </div>

        {/* Right Image */}
        <div className="hidden lg:mt-0 lg:col-span-5 lg:flex">
          <img src={logo} alt="Hero" className="w-full" />
        </div>
      </div>
    </section>
  );
};

export default About;
