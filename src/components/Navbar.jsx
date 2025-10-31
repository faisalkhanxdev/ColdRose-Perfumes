import React, { useState } from "react";
import { ShoppingBag, Heart, Menu, Search, X } from "lucide-react";

const Navbar = () => {
  const [openMenu, setOpenMenu] = useState(false);

  const navLinks = [
    { label: "HOME", id: "home" },
    { label: "OVERVIEW", id: "overview" },
    { label: "PRODUCTS", id: "products" },
    { label: "REVIEWS", id: "reviews" },
    { label: "CONTACT", id: "contact" },
  ];

  const handleScroll = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
      setOpenMenu(false);
    }
  };

  return (
    <>
      <div className="flex items-center justify-between p-4 sm:p-5 lg:px-20 xl:px-30">
        <div className="text-2xl sm:text-3xl lg:text-5xl">
          <h1 className="italic text-gray-500">
            Cold<span className="text-rose-500">Rose</span>
          </h1>
        </div>

        {/* Desktop */}
        <div className="hidden lg:flex items-center gap-4 text-md text-gray-500">
          {navLinks.map(({ label, id }, index, arr) => (
            <React.Fragment key={id}>
              <span
                onClick={() => handleScroll(id)}
                className="relative cursor-pointer transition-all duration-300 
                  after:content-[''] after:absolute after:left-1/2 after:bottom-0 
                  after:h-[1.5px] after:w-0 after:bg-gray-500 after:transition-all after:duration-300 
                  hover:after:w-full hover:after:left-0"
              >
                {label}
              </span>
              {index < arr.length - 1 && (
                <span className="text-gray-500">/</span>
              )}
            </React.Fragment>
          ))}
        </div>

        {/* Icons */}
        <div className="flex gap-3 items-center sm:gap-4">
          <Search className="w-5 h-5 sm:w-6 sm:h-6 cursor-pointer text-gray-500 hover:text-rose-500" />
          <Heart className="w-5 h-5 sm:w-6 sm:h-6 cursor-pointer text-gray-500 hover:text-rose-500" />
          <ShoppingBag className="w-5 h-5 sm:w-6 sm:h-6 cursor-pointer text-gray-500 hover:text-rose-500" />
          <span className="lg:hidden cursor-pointer">
            {openMenu ? (
              <X
                className="w-6 h-6 text-gray-500 hover:text-rose-500"
                onClick={() => setOpenMenu(false)}
              />
            ) : (
              <Menu
                className="w-6 h-6 text-gray-500 hover:text-rose-500"
                onClick={() => setOpenMenu(true)}
              />
            )}
          </span>
        </div>
      </div>

      {/* Mobile Menu */}
      {openMenu && (
        <>
          <div
            className="lg:hidden fixed inset-0 z-40 bg-black/20"
            onClick={() => setOpenMenu(false)}
          />
          <div className="lg:hidden fixed top-0 right-0 h-full w-64 sm:w-72 bg-[#faf8f6] shadow-xl z-50 animate-in slide-in-from-right duration-300 flex flex-col">
            <div
              className="absolute -left-10 top-5 bg-white p-2 rounded-full shadow-md cursor-pointer hover:bg-rose-100 transition"
              onClick={() => setOpenMenu(false)}
            >
              <X className="w-5 h-5 text-gray-700" />
            </div>

            <nav className="flex flex-col p-5">
              {navLinks.map(({ label, id }) => (
                <span
                  key={id}
                  onClick={() => handleScroll(id)}
                  className="py-3 text-gray-700 border-b hover:text-rose-500 transition-colors cursor-pointer"
                >
                  {label}
                </span>
              ))}
            </nav>
          </div>
        </>
      )}
    </>
  );
};

export default Navbar;
