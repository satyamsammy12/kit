import React from "react";

const GetStarted = () => {
  return (
    <div>
      <section class="relative px-2 py-12 lg:py-16 bg-white dark:bg-gray-900 transition-colors duration-300">
        <div class="text-center space-y-4">
          {/* <!-- Avatar stack --> */}
          <div class="inline-flex items-end justify-center w-full text-center mx-auto relative">
            <img
              src="https://avatar.iran.liara.run/public/9"
              alt=""
              class="absolute transform translate-x-24 ml-6 rounded-full w-12 h-12 md:w-16 md:h-16 border-4 border-indigo-600 dark:border-indigo-400"
            />
            <img
              src="https://avatar.iran.liara.run/public/64"
              alt=""
              class="absolute transform -translate-x-24 -ml-6 rounded-full w-12 h-12 md:w-16 md:h-16 border-4 border-indigo-600 dark:border-indigo-400"
            />
            <img
              src="https://avatar.iran.liara.run/public/13"
              alt=""
              class="absolute transform -translate-x-16 rounded-full w-16 h-16 md:w-20 md:h-20 border-4 border-indigo-600 dark:border-indigo-400"
            />
            <img
              src="https://avatar.iran.liara.run/public/60"
              alt=""
              class="absolute transform translate-x-16 rounded-full w-16 h-16 md:w-20 md:h-20 border-4 border-indigo-600 dark:border-indigo-400"
            />
            <img
              src="https://avatar.iran.liara.run/public/15"
              alt=""
              class="rounded-full w-20 h-20 md:w-24 md:h-24 border-4 border-indigo-600 dark:border-indigo-400 relative"
            />
          </div>

          {/* <!-- Heading --> */}
          <div class="animate-fade-in-up animation-delay-400">
            <h1 class="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-black tracking-tight">
              <span class="block bg-linear-to-r from-gray-900 via-purple-500 to-blue-500 bg-clip-text text-transparent dark:from-gray-100 dark:via-purple-400 dark:to-blue-300 animate-gradient-x">
                Ready to
              </span>
              <span class="block relative mt-2">
                <span class="bg-linear-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent animate-gradient-x dark:from-purple-300 dark:via-pink-300 dark:to-blue-300"></span>
                <span class="relative inline-block ml-4">
                  <svg
                    class="absolute bottom-2 left-0 w-full h-4 text-purple-400 dark:text-purple-300 animate-draw-line"
                    viewBox="0 0 410 18"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M6 6.4c16.8 16.8 380.8-11.2 397.6 5.602"
                      stroke="currentColor"
                      strokeWidth="3"
                      fill="none"
                      strokeLinecap="round"
                      class="animate-dash"
                    />
                  </svg>
                  <span class="relative bg-linear-to-r from-purple-400 to-blue-400 dark:from-purple-300 dark:to-blue-300 bg-clip-text text-transparent">
                    Get Started
                  </span>
                </span>
              </span>
            </h1>
          </div>

          {/* <!-- Paragraph --> */}
          <div class="animate-fade-in-up animation-delay-600">
            <p class="max-w-4xl mx-auto text-xl sm:text-2xl leading-relaxed text-gray-700 dark:text-gray-300">
              <span class="inline-block animate-typewriter">
                Join over 1,000+ satisfied clients who trust us with their IT
                infrastructure. Let’s discuss how we can accelerate your digital
                transformation and drive your business forward.
              </span>
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default GetStarted;
