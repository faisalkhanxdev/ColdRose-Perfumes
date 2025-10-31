import React from "react";
import { Facebook, Instagram, Twitter, Linkedin, Youtube } from "lucide-react";

const Contact = () => {
  return (
    <section className="bg-[#f9f9f9] py-16 px-6 text-center">
      <h2 className="text-3xl font-playfair italic font-semibold mb-3">
        Subscribe Us
      </h2>
      <p className="text-gray-500 mb-8 text-sm">
        Subscribe to our newsletter for discounts and updates.
      </p>

      {/* Input Field */}
      <div className="max-w-xl mx-auto flex flex-col sm:flex-row items-stretch border border-gray-300 rounded-md overflow-hidden shadow-sm bg-white">
        <input
          type="email"
          placeholder="Write your email address here..."
          className="flex-1 w-full p-3 outline-none text-sm text-gray-700 border-none"
        />
        <button className="bg-rose-600 cursor-pointer text-white px-6 py-3 text-sm font-medium hover:bg-rose-700 transition-all sm:w-auto w-full">
          SUBSCRIBE
        </button>
      </div>

      {/* Social Icons */}
      <div className="flex justify-center items-center gap-5 mt-8 text-gray-500">
        <a href="#" className="hover:text-blue-600 transition">
          <Facebook size={18} />
        </a>
        <a href="#" className="hover:text-pink-600 transition">
          <Instagram size={18} />
        </a>
        <a href="#" className="hover:text-blue-400 transition">
          <Twitter size={18} />
        </a>
        <a href="#" className="hover:text-blue-800 transition">
          <Linkedin size={18} />
        </a>
        <a href="#" className="hover:text-red-600 transition">
          <Youtube size={18} />
        </a>
      </div>
    </section>
  );
};

export default Contact;
