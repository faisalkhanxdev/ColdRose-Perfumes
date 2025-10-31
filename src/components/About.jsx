import React from "react";
import { ShoppingBag, BadgeCheck, ShoppingCart, RotateCw } from "lucide-react";

const icons = {
  ShoppingBag,
  BadgeCheck,
  ShoppingCart,
  RotateCw,
};

const items = [
  {
    id: 1,
    title: "100% High Quality Product",
    detail: "We ensure top quality standards",
    icon: "ShoppingBag",
  },
  {
    id: 2,
    title: "Best Quality Product",
    detail: "Original products from brand store",
    icon: "BadgeCheck",
  },
  {
    id: 3,
    title: "Free Shipping Charges",
    detail: "Inside City delivery within 5 days",
    icon: "ShoppingCart",
  },
  {
    id: 4,
    title: "Money Back Guarantee",
    detail: "We will take back product within 10 days",
    icon: "RotateCw",
  },
];

const About = () => {
  return (
    <div className="bg-white">
      {/* Features Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 py-12 text-center px-6 md:px-16">
        {items.map(({ id, title, detail, icon }) => {
          const Icon = icons[icon];
          return (
            <div
              key={id}
              className="flex flex-col items-center space-y-3 bg-white shadow-md hover:shadow-lg transition-shadow duration-300 rounded-xl py-8 px-4"
            >
              <div className="p-4 rounded-full bg-rose-50 shadow-inner">
                <Icon className="w-6 h-6 text-rose-500" />
              </div>
              <p className="text-md text-gray-800 font-medium">{title}</p>
              <p className="text-sm text-gray-600">{detail}</p>
            </div>
          );
        })}
      </div>

      {/* Best Perfume Makers */}
      <div className="w-full px-6 md:px-16 my-16">
        <div className="w-full grid grid-cols-1 md:grid-cols-2 overflow-hidden rounded-2xl shadow-lg min-h-[400px] md:min-h-[500px]">
          {/* Left - Image */}
          <div className="w-full h-full min-h-[300px] md:min-h-full">
            <img
              src="https://img.freepik.com/free-photo/front-view-beautiful-blonde-woman-concept_23-2148734995.jpg?t=st=1761863536~exp=1761867136~hmac=55b56ea7cfe4fcc9daa3a5c455e143ba9fe1bed6652783c661bab98e2680b39b&w=1480"
              alt="Lady with perfume"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Right - Text Section */}
          <div className="flex flex-col justify-center items-center bg-gray-50 text-center px-8 py-12 md:py-16 lg:px-16">
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-playfair italic font-semibold text-gray-800 mb-4 md:mb-6">
              Best Perfume Makers
            </h2>
            <p className="text-gray-600 max-w-lg mb-6 md:mb-8 text-sm md:text-base leading-relaxed">
              Immerse yourself in a symphony of delightful notes that dance upon
              your skin. Our perfumes blend artistry and passion, capturing the
              essence of femininity and allure. Enchanting aromas transport you
              to a realm of pure indulgence.
            </p>
            <button className="border border-gray-800 text-gray-800 px-6 py-2.5 rounded hover:bg-gray-800 hover:text-white transition-colors duration-300 font-medium">
              Learn More
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;