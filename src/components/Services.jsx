import React from "react";

const Services = () => {
  return (
    <div>
      <div class="container max-w-full p-30 bg-gray-900">
        <h2 class="text-4xl text-gray-50 font-bold text-center mb-12 transition-transform duration-500 transform hover:scale-105">
          Our Services
        </h2>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div class="service-card bg-gray-900 rounded-lg shadow-2xl p-6 text-center">
            <div class="text-5xl mb-4 transition-transform duration-300 transform hover:scale-110">
              🌐
            </div>
            <h3 class="text-2xl text-white font-semibold mb-2 transition-colors duration-300 hover:text-blue-500">
              Custom Software Development
            </h3>
            <p class="text-white">
              Tailored applications that solve your unique business challenges,
              from ERP systems to automation tools.
            </p>
          </div>
          <div class="service-card bg-gray-900 rounded-lg shadow-2xl p-6 text-center">
            <div class="text-5xl mb-4 transition-transform duration-300 transform hover:scale-110">
              🔍
            </div>
            <h3 class="text-2xl text-white font-semibold mb-2 transition-colors duration-300 hover:text-blue-500">
              AI & Machine Learning Solutions
            </h3>
            <p class="text-white">
              Improving your website’s visibility on search engines.Leverage
              AI-powered applications and ML models to automate workflows and
              enhance decision-making.
            </p>
          </div>
          <div class="service-card bg-gray-900 rounded-lg shadow-2xl p-6 text-center">
            <div class="text-5xl mb-4 transition-transform duration-300 transform hover:scale-110">
              🎨
            </div>
            <h3 class="text-2xl text-white font-semibold mb-2 transition-colors duration-300 hover:text-blue-500">
              Web & Mobile Development
            </h3>
            <p class="text-white">
              Designing eye-catching graphics and visual content.Responsive,
              user-centric websites and mobile apps designed to perform
              beautifully across devices.
            </p>
          </div>
          <div class="service-card bg-gray-900 rounded-lg shadow-2xl p-6 text-center">
            <div class="text-5xl mb-4 transition-transform duration-300 transform hover:scale-110">
              📈
            </div>
            <h3 class="text-2xl text-white font-semibold mb-2 transition-colors duration-300 hover:text-blue-500">
              ERP & Business Management Systems
            </h3>
            <p class="text-white">
              Integrated ERP and management solutions that streamline operations
              and enable smarter business decisions.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Services;
