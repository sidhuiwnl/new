import React from "react";
import {
  FaCogs,
  FaTools,
  FaBoxOpen,
  FaSyncAlt,
  FaWrench,
  FaHandsHelping,
  FaUserShield,
  FaTruck,
  FaClipboardCheck,
  FaChartLine,
  FaLaptopCode,
  FaNetworkWired,
  FaBullhorn,
} from "react-icons/fa";

const iconList = [
  FaCogs,
  FaTools,
  FaBoxOpen,
  FaSyncAlt,
  FaWrench,
  FaHandsHelping,
  FaUserShield,
  FaTruck,
  FaClipboardCheck,
  FaChartLine,
  FaLaptopCode,
  FaNetworkWired,
  FaBullhorn,
];

const content = [
  { title: "Engineering Designer & Consulting" },
  { title: "Control Panel Manufacturing" },
  { title: "Spares & Material Supply" },
  { title: "Retrofitting Solutions" },
  { title: "Repair and Service/AMC" },
  { title: "Service and Repairing" },
  { title: "On-Site Support" },
  { title: "Genuine Spares Supply (Trading)" },
  { title: "Annual Maintenance Contract Support (AMC)" },
  { title: "Comprehensive Maintenance Contract Support (CMC)" },
  { title: "Maintenance Support" },
  { title: "Erection Support" },
  { title: "On-Line Support" },
];

function Service() {
  return (
    <section className="w-full bg-black py-16" id="DMService">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <h1 className="text-5xl md:text-5xl text-white font-extrabold mb-12">
          OUR SERVICES
        </h1>

        <div className="grid gap-1 grid-cols-[repeat(auto-fit,minmax(200px,1fr))]">
          {content.map((item, index) => {
            const Icon = iconList[index % iconList.length];
            return (
              <div
                key={index}
                className="bg-black border border-white/10 rounded-xl p-8 flex flex-col items-center justify-center transition-all duration-300 hover:border-white/30"
              >
                <Icon size={28} className="text-white mb-4" />
                <p className="text-sm font-medium text-white text-center leading-snug">
                  {item.title}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Service;
