import React from "react";

const perfumes = [
  {
    id: 1,
    name: "Best Perfume",
    price: "$290.00",
    img: "https://images.unsplash.com/photo-1458538977777-0549b2370168?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1174",
  },
  {
    id: 2,
    name: "Best Perfume",
    price: "$290.00",
    img: "https://images.unsplash.com/photo-1590736704728-f4730bb30770?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=774",
  },
  {
    id: 3,
    name: "Best Perfume",
    price: "$290.00",
    img: "https://images.unsplash.com/photo-1593487568720-92097fb460fb?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170",
  },
  {
    id: 4,
    name: "Best Perfume",
    price: "$290.00",
    img: "https://images.unsplash.com/photo-1661625079424-dc3870671f24?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=764",
  },
];

const PerfumeCollection = () => {
  return (
    <section className="py-20 bg-white">
      {/* Heading */}
      <div className="text-center mb-12">
        <h2 className="text-3xl font-playfair italic font-semibold mb-2">
          Check Our Perfumes
        </h2>
        <p className="text-gray-500 text-sm">
          Check out our selection of best perfumes.
        </p>
      </div>

      {/* Grid */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-2 gap-6 px-6">
        {perfumes.map((perfume) => (
          <div
            key={perfume.id}
            className="bg-[#f8f8f8] flex flex-col items-center justify-center text-center p-6 border border-gray-200 rounded"
          >
            <img
              src={perfume.img}
              alt={perfume.name}
              className="w-full cursor-pointer h-80 object-cover mb-4 rounded"
            />
            <h3 className="font-playfair italic text-base mb-1">
              {perfume.name}
            </h3>
            <p className="text-gray-600 text-sm">{perfume.price}</p>
          </div>
        ))}
      </div>

      {/* Button */}
      <div className="text-center mt-10">
        <button className="border rounded cursor-pointer  border-gray-400 text-gray-700 text-sm px-6 py-2 hover:bg-gray-100 transition">
          SHOP MORE
        </button>
      </div>
    </section>
  );
};

export default PerfumeCollection;
