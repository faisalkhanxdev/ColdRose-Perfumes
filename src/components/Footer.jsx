import React from "react";

const Footer = () => {
  return (
    <footer className="bg-[#faf8f6] text-gray-700 border-t border-gray-200">
      <div className="max-w-6xl mx-auto px-6 py-10 grid gap-8 md:grid-cols-3">
        {/* Brand Section */}
        <div>
          <h2 className="text-2xl font-playfair italic font-semibold">
            Cold<span className="text-rose-600">Rose</span>
          </h2>
          <p className="text-sm mt-3 text-gray-500 leading-relaxed">
            Our perfumes blend artistry and passion, capturing the essence of
            femininity and allure aromas.
          </p>
        </div>

        {/* Links Section */}
        <div className="grid grid-cols-2 gap-4 text-sm">
          <ul className="space-y-2">
            <li className="hover:text-rose-600 cursor-pointer">Home</li>
            <li className="hover:text-rose-600 cursor-pointer">Privacy Policy</li>
            <li className="hover:text-rose-600 cursor-pointer">
              Terms & Conditions
            </li>
            <li className="hover:text-rose-600 cursor-pointer">
              Help & Support
            </li>
            <li className="hover:text-rose-600 cursor-pointer">Contact</li>
          </ul>
          <ul className="space-y-2">
            <li className="hover:text-rose-600 cursor-pointer">About</li>
            <li className="hover:text-rose-600 cursor-pointer">Shipping</li>
            <li className="hover:text-rose-600 cursor-pointer">Affiliate</li>
            <li className="hover:text-rose-600 cursor-pointer">Licence</li>
            <li className="hover:text-rose-600 cursor-pointer">Refund</li>
          </ul>
        </div>

        {/* Contact Section */}
        <div>
          <p className="text-sm mb-1 font-medium">faishalkhan957@gmail.com</p>
          <p className="text-sm mb-1 text-gray-500">
            Himayatnagar, Hyderabad
          </p>
          <p className="text-sm text-gray-500">+91 8051941891</p>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-200 text-center py-4 text-xs text-gray-500">
        © 2025 <span className="font-semibold">ColdRose</span>. Designed by{" "}
        <a
          href="#"
          className="text-rose-600 hover:underline font-medium"
        >
          Faisal Khan
        </a>
        .
      </div>
    </footer>
  );
};

export default Footer;
