import React from "react";
import imgpart from "../../src/assets/integrity.avif";
import machineimg from "../../src/assets/machine.gif";
import manandmachine from "../../src/assets/manandmachine.gif";
import repair from "../../src/assets/repair.jpg";
import controlpannel from "../../src/assets/controlpannel.avif";

const ProductGrid = () => {
  return (
   <div className="bg-[#0c0d0e] min-h-screen p-4 sm:p-6 text-white">
  <h1 className="text-3xl sm:text-4xl md:text-5xl py-6 sm:py-10 font-light text-center mb-6 text-[#888891] tracking-tighter">
    Our Core Values
  </h1>
  <p className="text-center max-w-4xl mx-auto text-gray-300 text-base sm:text-lg leading-relaxed mb-8 sm:mb-12">
    Machines, devices that use power to apply forces and control movement,
    are integral to modern society. They range from simple tools to complex
    automated systems, enabling us to perform tasks more efficiently and with
    greater precision.
  </p>

  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 max-w-6xl mx-auto">
    {/* Featured Product */}
    <div
      className="md:col-span-2 relative overflow-hidden rounded-lg group h-60 sm:h-80"
    >
      <div
        className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110 grayscale"
        style={{ backgroundImage: `url(${imgpart})` }}
      ></div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>

      <div className="relative p-4 sm:p-6 flex flex-col h-full">
        <p className="text-xs sm:text-sm text-gray-300">Featured Product</p>
        <h2 className="text-xl sm:text-2xl font-semibold">Innovation</h2>
        <p className="mt-2 text-xs sm:text-sm max-w-md text-gray-200 opacity-0 translate-y-3 transition-all duration-500 group-hover:opacity-100 group-hover:translate-y-0">
          Transform how your infrastructure thinks and evolves. Neural Core combines
          AI-driven automation with intelligent scaling to create a self-evolving system.
        </p>
        <button className="absolute bottom-3 sm:bottom-4 left-3 sm:left-4 bg-[#ff5a2c] text-black rounded-sm px-3 py-2 transition-transform duration-300 hover:scale-110">
          →
        </button>
      </div>
    </div>

    {/* Product Lineup */}
    <div className="bg-[#ff5a2c] text-black rounded-lg p-4 sm:p-6 flex flex-col justify-between">
      <p className="text-xs sm:text-sm mb-1 sm:mb-2">Product Lineup</p>
      <h2 className="text-lg sm:text-2xl font-bold mb-2 sm:mb-4">
        Platform Suite Neural-Powered Infrastructure
      </h2>
      <p className="text-xs sm:text-sm">
        They range from simple tools to complex automated systems, enabling us
        to perform tasks more efficiently and with greater precision.
      </p>
      <p className="mt-4 sm:mt-6 text-xs sm:text-sm">⚡ Service at your Doorstep</p>
    </div>

    {/* Reusable Cards */}
    {[
      { title: "Integrity", img: machineimg },
      { title: "Responsibility", img: manandmachine },
      { title: "Quality", img: repair },
      { title: "Move Forward", img: controlpannel },
    ].map((item, i) => (
      <div
        key={i}
        className="relative overflow-hidden rounded-lg group h-40 sm:h-52"
      >
        <div
          className="absolute inset-0 bg-cover bg-center transition-all duration-500 group-hover:scale-110 filter grayscale group-hover:grayscale-0"
          style={{ backgroundImage: `url(${item.img})` }}
        ></div>
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="relative p-3 sm:p-4">
          <h2 className="text-base sm:text-lg font-semibold">{item.title}</h2>
          <p className="mt-1 sm:mt-2 text-xs sm:text-sm text-gray-300 opacity-0 translate-y-3 transition-all duration-500 group-hover:opacity-100 group-hover:translate-y-0">
            Learn more about {item.title}.
          </p>
        </div>
        <button className="absolute bottom-3 left-3 bg-[#ff5a2c] text-black rounded-sm px-2 sm:px-3 py-1 sm:py-2 transition-transform duration-300 hover:scale-110">
          →
        </button>
      </div>
    ))}

    {/* Neural Core 4.0b */}
    <div className="bg-[#1c1c1c] rounded-lg p-4 sm:p-6 flex flex-col justify-between">
      <div>
        <h2 className="text-lg sm:text-xl font-semibold">SVG</h2>
        <p className="text-xs sm:text-sm text-gray-400 ">
          Quality and Service in one hand.
        </p>
        <p className="text-xs sm:text-sm mt-4 sm:mt-6">Development Progress</p>
        <h3 className="text-xl sm:text-2xl font-bold">84.7%</h3>
      </div>
      <button className="mt-3 sm:mt-4 bg-[#ff5a2c] text-black rounded-md px-3 self-end transition-transform duration-300 hover:scale-110">
        →
      </button>
    </div>
  </div>
</div>

  );
};


export default ProductGrid;



