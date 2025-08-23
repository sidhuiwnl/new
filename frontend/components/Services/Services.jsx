import React, { useState } from "react";
import { ChevronLeft, ChevronRight, Calendar } from "lucide-react";
import { Link } from "react-router-dom";


const steps = [
  {
    image: "./1.png",
    title: "Service 1 — Engineering Design & Consulting",
    description:
      "We are providing a detailed electrical desiigns are passed to the panel manufacturing facility for construction. Our engineers use the lan operate within your specifications as required. ",
    time: "1",
    // timeLabel: "sec",
    subtext: "",
  },
  {
    image: "./2.png",
    title: "Service 2 — Control Panel Manufacturing",
    description:
      "We can give the complete customized manufacturing solutions to customer for various applications and completely test all control panels by logic sequence test and power junction boxes to control suites. ",
    time: "2",
    // timeLabel: "min",
    subtext: "",
  },
  {
    image: "./3.png",
    title: "Service 3 — Spares & Material Supply",
    description:
      "PCC panel made by high quality Panel Enclosure with the simple structure for easy maintenance. These are capable enough to control various industrial operations with guaranteed performance.",
    time: "3",
    // timeLabel: "min",
    subtext: "",
  },
   {
    image: "./4.png",
    title: "Service 4 — Retrofitting Solutions",
    description:
      "We are providing the retrofitting electrification solutions to your existing panels with the latest technology for improve your plant efficiency & improve your production capacity. Retrofitting’s are normally the easiest way to change the new technology in low cost for your existing old technology.",
    time: "4",
    // timeLabel: "min",
    subtext: "",
  },
   {
    image: "./5.png",
    title: "Service 5 — Repair and Service/AMC",
    description:
      "We provide the complete repair and service & AMC solution to customer for control systems, Drives (DC & VFD) and programmable logic controllers (PLC). Capabilities include testing, part replacement, preventative maintenance, application program backup, documentation, troubleshooting, on-site services, and application engineering.",
      time: "5",
    // timeLabel: "min",
    subtext: "",
  },
  {
    image: "./6.png",
    title: "Service 6 — Service and Repairing",
    description:
      "We are providing the retrofitting electrification solutions to your existing panels with the latest technology for improve your plant efficiency & improve your production capacity. Retrofitting’s are normally the easiest way to change the new technology in low cost for your existing old technology.",
    time: "6",
    // timeLabel: "min",
    subtext: "",
  },
   {
    image: "./7.png",
    title: "Service 7 — On Site Support",
    description:
      "We provide the complete on-site support by visiting your location and give complete care to the machines",
      time: "7",
    // timeLabel: "min",
    subtext: "",
  },
  {
    image: "./8.png",
    title: "Service 8 — Genuine Spares Supply(Trading)",
    description:
      "We provide the complete on-site support by visiting your location and give complete care to the machines",
      time: "8",
    // timeLabel: "min",
    subtext: "",
  },
  {
    image: "./9.png",
    title: "Service 9 — Annual Maintenance Contract Support(AMC)",
    description:
      "We provide the complete on-site support by visiting your location and give complete care to the machines",
      time: "9",
    // timeLabel: "min",
    subtext: "",
  },
  {
    image: "./10.png",
    title: "Service 10 — Comprehensive Maintenance Contract Support (CMC)",
    description:
      "We provide the complete on-site support by visiting your location and give complete care to the machines",
      time: "10",
    // timeLabel: "min",
    subtext: "",
  },
  {
    image: "./11.png",
    title: "Service 11 — Maintenance Support",
    description:
      "We provide the complete on-site support by visiting your location and give complete care to the machines",
      time: "11",
    // timeLabel: "min",
    subtext: "",
  },
   {
    image: "./12.png",
    title: "Service 12 — Erection Support",
    description:
      "We provide the complete on-site support by visiting your location and give complete care to the machines",
      time: "12",
    // timeLabel: "min",
    subtext: "",
  },
  {
    image: "./13.png",
    title: "Service 12 — Erection Support",
    description:
      "We provide the complete on-site support by visiting your location and give complete care to the machines",
      time: "12",
    // timeLabel: "min",
    subtext: "",
  },
];


export default function Service() {
  const [currentIndex, setCurrentIndex] = useState(0);


  const prevStep = () => {
    setCurrentIndex((prev) => (prev === 0 ? steps.length - 1 : prev - 1));
  };


  const nextStep = () => {
    setCurrentIndex((prev) => (prev === steps.length - 1 ? 0 : prev + 1));
  };


  return (
    <div className="min-h-screen bg-[#0c0d0e] flex flex-col justify-center items-center p-6 space-y-6">
       
        <h1 className="text-4xl md:text-5xl font-light text-center py-4 text-[#888891] tracking-tighter bg-[#0c0d0e]">
          Our Services 
        </h1>
      {/* New Services Card (always visible) */}
      <div className="bg-[#1A1A1A] rounded-xl p-6 w-full max-w-6xl text-center">
        <h3 className="text-[#FF4D00] text-lg font-semibold tracking-wide">
          Services
        </h3>
        <p className="text-gray-400 max-w-2xl mx-auto mt-2">
          Explore our comprehensive range of solutions designed to simplify your operations and accelerate business growth.
        </p>
      </div>


      {/* Carousel Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-6xl w-full">
       
        {/* Left Image */}
        <div className="bg-[#1A1A1A] rounded-xl overflow-hidden flex items-center justify-center p-4">
          <img
            src={steps[currentIndex].image}
            alt={steps[currentIndex].title}
            className="rounded-lg object-cover"
          />
        </div>


        {/* Middle Content */}
        <div className="bg-[#1A1A1A] rounded-xl p-6 flex flex-col justify-between">
          <div>
            <h2 className="text-white text-2xl font-semibold mb-4">
              {steps[currentIndex].title}
            </h2>
            <p className="text-gray-400 leading-relaxed">
              {steps[currentIndex].description}
            </p>
          </div>
          <div className="mt-6">
            <span className="text-white text-3xl font-semibold">
              {steps[currentIndex].time}
            </span>
            <span className="text-gray-500 ml-1">
              {steps[currentIndex].timeLabel}
            </span>
            <p className="text-gray-500 text-sm">
              {steps[currentIndex].subtext}
            </p>
          </div>
        </div>


        {/* Right Action */}
        <div className="bg-[#1A1A1A] rounded-xl p-6 flex flex-col justify-between">
          {/* Carousel Controls */}
          <div className="flex items-center justify-between">
            <div className="flex space-x-2">
              {steps.map((_, i) => (
                <div
                  key={i}
                  className={`w-2 h-2 rounded-full ${
                    i === currentIndex ? "bg-[#FF4D00]" : "bg-gray-500"
                  }`}
                />
              ))}
            </div>
            <div className="flex space-x-4">
              <button
                onClick={prevStep}
                className="text-[#FF4D00] hover:text-orange-500"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                onClick={nextStep}
                className="text-[#FF4D00] hover:text-orange-500"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>


          {/* CTA */}
          <div>
            <Link 
            onClick={() => window.scrollTo({ top: 0, behavior: "instant" })}
            to={"/contact"} className="bg-[#FF4D00] hover:bg-[#e64500] text-white py-2 px-4 rounded-lg font-medium flex items-center space-x-2">
              <Calendar size={16} />
              <span>Contact Us</span>
            </Link>
            <p className="text-gray-400 text-sm mt-4">
              Contact us to process in action.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}



