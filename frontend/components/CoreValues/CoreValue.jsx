import React from "react";
import imgpart from "../../src/assets/integrity.avif";
import machineimg from "../../src/assets/machine.gif";
import manandmachine from "../../src/assets/manandmachine.gif";
import repair from "../../src/assets/repair.jpg";
import controlpannel from "../../src/assets/controlpannel.avif";

const ProductGrid = () => {
  return (
    <div className="bg-[#0c0d0e] min-h-screen p-6 text-white ">
        <h1 className="text-4xl md:text-7xl py-10 font-bold text-center mb-6 text-gray-100">
          OUR CORE VALUES
        </h1>
        <p className="text-center max-w-4xl mx-auto text-gray-300 text-lg leading-relaxed mb-12">
          Machines, devices that use power to apply forces and control movement,
          are integral to modern society. They range from simple tools to complex
          automated systems, enabling us to perform tasks more efficiently and with
          greater precision.
        </p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-2 max-w-4xl mx-auto">
       
        {/* Neural Core Featured */}
        <div
          className="col-span-2 relative overflow-hidden rounded-sm group"
          style={{ height: "320px" }}
        >
          {/* Background image with zoom on hover */}
          <div
            className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110 grayscale"
            style={{ backgroundImage: `url(${imgpart})` }}
          ></div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>


          {/* Content */}
          <div className="relative p-6 flex flex-col h-full">
            <p className="text-sm text-gray-300">Featured Product</p>
            <h2 className="text-2xl font-semibold">Innovation</h2>


            {/* Hidden text that fades in on hover */}
            <p className="mt-2 text-sm max-w-md text-gray-200 opacity-0 translate-y-3 transition-all duration-500 group-hover:opacity-100 group-hover:translate-y-0">
              Transform how your infrastructure thinks and evolves. Neural Core combines
              AI-driven automation with intelligent scaling to create a self-evolving system.
            </p>


            {/* Button with hover scale */}
          <button className="absolute bottom-4 left-4 bg-[#ff5a2c] text-black rounded-sm px-3 py-2 transition-transform duration-300 hover:scale-110">
  →
</button>


          </div>
        </div>


        {/* Product Lineup */}
        <div className="bg-[#ff5a2c] text-black rounded-lg p-6 flex flex-col justify-between">
          <p className="text-sm mb-2">Product Lineup</p>
          <h2 className="text-2xl font-bold mb-4">
            Platform Suite Neural-Powered Infrastructure
          </h2>
          <p className="text-sm">
           They range from simple tools to complex automated systems, enabling us to perform tasks more efficiently and with greater precision.
          </p>
          <p className="mt-6 text-sm">⚡ Service at your Doorstep</p>
        </div>


        {/* Reusable card component */}
        {[
          { title: "Integrity", img: machineimg },
          { title: "Responsibility", img: manandmachine },
          { title: "Quality", img: repair },
          { title: "Move Forward", img: controlpannel }
        ].map((item, i) => (
          <div
            key={i}
            className="relative overflow-hidden rounded-lg group"
            style={{ height: "200px" }}
          >
            <div
className="absolute inset-0 bg-cover bg-center transition-all duration-500 group-hover:scale-110 filter grayscale group-hover:grayscale-0"
              style={{ backgroundImage: `url(${item.img})` }}
            ></div>
            <div className="absolute inset-0 bg-black/40"></div>


            <div className="relative p-4">
              <h2 className="text-lg font-semibold">{item.title}</h2>
              <p className="mt-2 text-sm text-gray-300 opacity-0 translate-y-3 transition-all duration-500 group-hover:opacity-100 group-hover:translate-y-0">
                Learn more about {item.title}.
              </p>
            </div>


            <button className="absolute bottom-4 left-4 bg-[#ff5a2c] text-black rounded-sm px-3 py-2 transition-transform duration-300 hover:scale-110">
              →
            </button>
          </div>
        ))}


        {/* Neural Core 4.0b */}
        <div className="bg-[#1c1c1c] rounded-lg p-6 flex flex-col justify-between">
          <div>
            <h2 className="text-xl font-semibold">SVG</h2>
            <p className="text-sm text-gray-400 ">
              Quality and Service in one hand.
            </p>
            <p className="text-sm mt-6">Development Progress</p>
            <h3 className="text-2xl font-bold">84.7%</h3>
          </div>
          <button className="mt-4 bg-[#ff5a2c] text-black rounded-md px-3 self-end transition-transform duration-300 hover:scale-110">
            →
          </button>
        </div>
      </div>
    </div>
  );
};


export default ProductGrid;



