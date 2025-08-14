import React from "react";
import { SparklesCore } from "../sparkles";

export function AboutHeading() {
  return (
    <div className="min-h-screen w-full bg-black flex flex-col items-center justify-center overflow-hidden px-4">
      {/* Heading */}
      <h1 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl xl:text-8xl font-bold text-center text-white relative z-20 mt-28 sm:mt-24">
        Who We Are
      </h1>

      {/* Sparkle line */}
      <div className="w-full max-w-[40rem] h-10 sm:h-20 relative mt-6 sm:mt-10">
        {/* Gradients */}
        <div className="absolute inset-x-10 sm:inset-x-20 top-0 bg-gradient-to-r from-transparent via-indigo-500 to-transparent h-[2px] w-3/4 blur-sm" />
        <div className="absolute inset-x-10 sm:inset-x-20 top-0 bg-gradient-to-r from-transparent via-indigo-500 to-transparent h-px w-3/4" />
        <div className="absolute inset-x-28 sm:inset-x-60 top-0 bg-gradient-to-r from-transparent via-sky-500 to-transparent h-[5px] w-1/4 blur-sm" />
        <div className="absolute inset-x-28 sm:inset-x-60 top-0 bg-gradient-to-r from-transparent via-sky-500 to-transparent h-px w-1/4" />

        {/* Sparkles */}
        <SparklesCore
          background="transparent"
          minSize={0.4}
          maxSize={1}
          particleDensity={1200}
          className="w-full h-full"
          particleColor="#FFFFFF"
        />

        {/* Mask effect */}
        <div className="absolute inset-0 w-full h-full bg-black [mask-image:radial-gradient(250px_150px_at_top,transparent_20%,white)] sm:[mask-image:radial-gradient(350px_200px_at_top,transparent_20%,white)]"></div>
      </div>

      {/* Text section */}
      <div className="bg-black text-white mt-8 sm:mt-10 font-sans text-sm sm:text-base md:text-lg text-justify leading-relaxed max-w-6xl px-4 sm:px-8 md:px-12">
        <p>
          SVG Electric & Control Products was started its business activities in
          the year 2017 by Mr.S.Venugopal B.E., DEEE, PGDIA. as a service
          provider. He is a first generation entrepreneur hailing from
          Krishnagiri District, TamilNadu (India). But it legally registered as
          a Sole Proprietorship firm in 2018 in the industry. He has more than 5
          years’ experience in Control panels, Drives & Automation fields. He
          successfully commissioned lot sugar automation projects (Centrifugal
          machine & Mill Section, etc..,) and Pulp & Paper Projects (Paper
          Machine sectional drives, Winder application panels) for various group
          of companies.
        </p>

        <p className="my-4">
          Our organization is a Manufacturer & supplier of customized control
          panel & Automation panel, Design & Consulting, Spares & Materials
          supplier and Repair & service provider of qualitative product range.
          Our products and services range comprises of Drive Repair Service,
          Control Panel Repair service, Retrofitting & AMC. We offer full
          industrial automation solutions for Sugar & Distillery mills, Pulp &
          Paper Mills, cement mill, power plant, stone crusher, Domestic and
          commercial sectors.
        </p>

        <p className="my-4">
          Our products are so made that they suit the diverse requirements of
          industrial and commercial sectors. Due to our excellent services and
          superior quality products, we attain a good market position in the
          industry. Our Young and dynamic team can provide systems integration,
          project management, design, programming, commissioning and training
          and documentation services for all of your factory automation needs.
          We can provide complete turnkey solutions or expertise at any time
          during an automation project from conception to completion.
        </p>
      </div>
    </div>
  );
}
