

import { useState } from "react"
import { ChevronRight } from "lucide-react"
import { Link } from "react-router-dom";


const cardData = [
  {
    id: "01",
    number: "01",
    title: "Drive Panel",
    subtitle: "Custom drive control solutions for efficient motor operation and advanced automation systems.",
    description: "Control panel for motors",
    image: "/drive-panel.png",
    content: {
      title: "Efficient motor control and automation",
      description: "Custom drive control systems that enhance performance and ensure reliability in industrial automation.",
      features: ["Energy efficiency", "Automation ready", "Custom configurations", "High reliability"],
    },
  },
  {
    id: "02",
    number: "02",
    title: "PLC/HMI Panel",
    subtitle: "Programmable logic controllers with intuitive human-machine interfaces for seamless operation.",
    description: "Automation interface",
    image: "/plc-hmi-panel.png",
    content: {
      title: "Seamless control with PLC & HMI",
      description: "Combine automation control with user-friendly HMI for smooth operation and monitoring.",
      features: ["User-friendly interface", "Programmable logic", "Remote monitoring", "Custom automation"],
    },
  },
  {
    id: "03",
    number: "03",
    title: "PCC",
    subtitle: "Power control centers for reliable industrial power distribution and management.",
    description: "Power distribution system",
    image: "/pcc-panel.png",
    content: {
      title: "Reliable industrial power control",
      description: "Centralized power control ensuring safe and efficient distribution across industrial setups.",
      features: ["Centralized power", "Safe distribution", "Scalable design", "Robust protection"],
    },
  },
  {
    id: "04",
    number: "04",
    title: "MCC",
    subtitle: "Motor control centers providing centralized management for multiple motor operations.",
    description: "Motor management system",
    image: "/mcc-panel.png",
    content: {
      title: "Centralized motor management",
      description: "Efficiently control and monitor multiple motors with advanced MCC solutions.",
      features: ["Multiple motor support", "Centralized control", "Scalable systems", "Enhanced protection"],
    },
  },
  {
    id: "05",
    number: "05",
    title: "APFCR Panel",
    subtitle: "Active power factor correction solutions for optimized electrical efficiency.",
    description: "Power efficiency panel",
    image: "/apfcr-panel.png",
    content: {
      title: "Optimized electrical efficiency",
      description: "Improve system performance and reduce energy losses with APFCR technology.",
      features: ["Power factor correction", "Energy savings", "Automatic adjustment", "Improved efficiency"],
    },
  },
  {
    id: "06",
    number: "06",
    title: "AMF Panel",
    subtitle: "Automatic mains failure backup systems ensuring uninterrupted power supply.",
    description: "Backup power panel",
    image: "/amf-panel.png",
    content: {
      title: "Uninterrupted power backup",
      description: "Ensure continuous operations with automatic mains failure (AMF) systems.",
      features: ["Automatic switching", "Uninterrupted power", "Backup readiness", "System safety"],
    },
  },
];


export function Provide() {
  const [activeCard, setActiveCard] = useState("01")

  const activeCardData = cardData.find((card) => card.id === activeCard) || cardData[0]

  return (
    <div className="w-full p-20 mx-auto bg-[#0c0d0e] text-white">
       <h1 className="text-4xl md:text-7xl font-bold text-center mb-6 text-gray-100">
          OUR SOLUTIONS
        </h1>
      <div className="flex gap-6 h-[600px]">
        
        <div className="flex flex-col gap-4 w-80">
          {cardData.map((card, index) => (
            <div
              key={card.id}
              onClick={() => setActiveCard(card.id)}
              className={`
                relative cursor-pointer transition-all duration-500 ease-out rounded-lg overflow-hidden
                ${
                  activeCard === card.id
                    ? "bg-[#ff6347] h-80 shadow-2xl transform scale-105"
                    : "bg-[#2a2a2a] h-20 hover:bg-[#333] hover:scale-102"
                }
              `}
            >
              {/* Card Content */}
              <div className="p-6 h-full flex flex-col justify-between">
                {/* Header */}
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-mono opacity-70">{card.number}</span>
                    <ChevronRight className="w-4 h-4 opacity-50" />
                  </div>
                </div>

                {/* Title and Content */}
                <div
                  className={`
                  transition-all duration-500 ease-out
                  ${activeCard === card.id ? "opacity-100 transform translate-y-0" : "opacity-0 transform translate-y-4"}
                `}
                >
                  <h3 className="text-xl font-bold mb-2">{card.title}</h3>
                  <p className="text-sm opacity-90 mb-4 leading-relaxed">{card.subtitle}</p>

                  {/* Image placeholder for active card */}
                  {activeCard === card.id && card.image && (
                    <div className="bg-black/20 rounded-md h-24 mb-4 overflow-hidden">
                      <div className="w-full h-full bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center">
                        <div className="w-16 h-8 bg-white/10 rounded"></div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Collapsed state title */}
                <div
                  className={`
                  transition-all duration-300 ease-out
                  ${activeCard === card.id ? "opacity-0 transform -translate-y-4" : "opacity-100 transform translate-y-0"}
                `}
                >
                  <h4 className="font-semibold">{card.title}</h4>
                </div>
              </div>

              {/* Active indicator */}
              {activeCard === card.id && (
                <div className="absolute bottom-4 left-6">
                  <div className="flex gap-1">
                    {[...Array(3)].map((_, i) => (
                      <div key={i} className="w-1 h-1 bg-white/60 rounded-full"></div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Right side - Content */}
        <div className="flex-1 bg-[#2a2a2a] rounded-lg p-8 relative overflow-hidden">
          {/* Case Study label */}
          <div className="absolute top-6 right-6 text-xs font-mono text-gray-400 flex items-center gap-2">
            Case Study
            <div className="w-8 h-px bg-gray-600"></div>
            <span>01</span>
          </div>

          {/* Main content with smooth transitions */}
          <div key={activeCard} className="animate-in fade-in slide-in-from-right-4 duration-500">
            <h2 className="text-3xl font-bold mb-6 leading-tight max-w-md">{activeCardData.content.title}</h2>

            <p className="text-gray-300 mb-8 max-w-md leading-relaxed">{activeCardData.content.description}</p>

            {/* Feature grid */}
            <div className="grid grid-cols-4 gap-6 mb-12">
              {activeCardData.content.features.map((feature, index) => (
                <div
                  key={feature}
                  className="animate-in fade-in slide-in-from-bottom-2 duration-700"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="w-2 h-2 bg-[#ff6347] rounded-full mb-3"></div>
                  <p className="text-sm text-gray-400">{feature}</p>
                </div>
              ))}
            </div>

            {/* Dot pattern grid */}
            <div className="grid grid-cols-8 gap-3 mb-8 max-w-sm">
              {[...Array(32)].map((_, i) => (
                <div
                  key={i}
                  className="w-1 h-1 bg-gray-600 rounded-full animate-in fade-in duration-1000"
                  style={{ animationDelay: `${i * 50}ms` }}
                ></div>
              ))}
            </div>
          </div>

          {/* Bottom CTA */}
          <div className="absolute bottom-8 right-8">
            <Link to={"/services"} className="bg-[#ff6347] text-white px-6 py-3 rounded-lg font-medium flex items-center gap-2 hover:bg-[#ff5722] transition-colors duration-300">
              Explore Services in Depth
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
