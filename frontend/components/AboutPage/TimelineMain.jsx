import React from "react";
import { Timeline } from "./Timeline";
import svgfactory from "../../src/assets/SVGINDUSTRY.jpeg";
import svgpanel from "../../src/assets/svgpanel.jpeg";

export function TimelineMain() {
  const data = [
    {
      title: "2017",
      content: (
        <div>
          <p
            className="mb-8 text-xs font-normal text-white md:text-lg dark:text-neutral-200">
            SVG Electric & Control Products was started its business
activities in the year 2017 by Mr.S.Venugopal B.E., DEEE, PGDIA. as
a service provider. He is a first generation entrepreneur hailing
from Krishnagiri District, TamilNadu (India).
          </p>
          <div className="grid grid-cols-2 gap-4">
            <img
              src="https://content.jdmagicbox.com/v2/comp/bangalore/86/080p5114186/catalogue/pragathi-controls-kanakapura-road-bangalore-panel-board-manufacturers-1xgs7uu.jpg"
              alt="startup template"
              width={500}
              height={500}
              className="h-20 w-full rounded-lg object-cover shadow-[0_0_24px_rgba(34,_42,_53,_0.06),_0_1px_1px_rgba(0,_0,_0,_0.05),_0_0_0_1px_rgba(34,_42,_53,_0.04),_0_0_4px_rgba(34,_42,_53,_0.08),_0_16px_68px_rgba(47,_48,_55,_0.05),_0_1px_0_rgba(255,_255,_255,_0.1)_inset] md:h-44 lg:h-60" />
            <img
              src="https://i0.wp.com/www.ecegroup.in/wp-content/uploads/2023/06/apfc-panel2.jpg?fit=1000%2C750&ssl=1"
              alt="startup template"
              width={500}
              height={500}
              className="h-20 w-full rounded-lg object-cover shadow-[0_0_24px_rgba(34,_42,_53,_0.06),_0_1px_1px_rgba(0,_0,_0,_0.05),_0_0_0_1px_rgba(34,_42,_53,_0.04),_0_0_4px_rgba(34,_42,_53,_0.08),_0_16px_68px_rgba(47,_48,_55,_0.05),_0_1px_0_rgba(255,_255,_255,_0.1)_inset] md:h-44 lg:h-60" />
           
          </div>
        </div>
      ),
    },
    {
      title: "2018",
      content: (
        <div>
          <p
            className="mb-8 text-xs font-normal text-white md:text-lg dark:text-neutral-200">
           But it legally registered as a Sole Proprietorship firm in 2018 in the industry. He has more than 5 years’ experience in Control panels, Drives & Automation fields. He successfully commissioned lot sugar automation projects.
          </p>
         
          <div className="grid grid-cols-2 gap-4">
            <img
              src={svgpanel}
              alt="hero template"
              width={500}
              height={500}
              className="h-20 w-full rounded-lg object-cover shadow-[0_0_24px_rgba(34,_42,_53,_0.06),_0_1px_1px_rgba(0,_0,_0,_0.05),_0_0_0_1px_rgba(34,_42,_53,_0.04),_0_0_4px_rgba(34,_42,_53,_0.08),_0_16px_68px_rgba(47,_48,_55,_0.05),_0_1px_0_rgba(255,_255,_255,_0.1)_inset] md:h-44 lg:h-60" />
           
          </div>
        </div>
      ),
    },
    {
      title: "2023",
      content: (
        <div>
          <p
            className="mb-4 text-xs font-normal text-white md:text-lg dark:text-neutral-200">
           5+ Years of Excellence
          </p>
          <div className="mb-8">
            <div
              className="flex items-center gap-2 text-xs text-white md:text-sm dark:text-neutral-300">
              Achieved expertise in Control Panels, Drives & Automation with numerous successful projects.
            </div>
           
           
          </div>
          <div className="grid grid-cols-2 gap-4">
           
            <img
              src={svgfactory}
              alt="bento template"
              width={500}
              height={500}
              className="h-20 w-full rounded-lg object-cover shadow-[0_0_24px_rgba(34,_42,_53,_0.06),_0_1px_1px_rgba(0,_0,_0,_0.05),_0_0_0_1px_rgba(34,_42,_53,_0.04),_0_0_4px_rgba(34,_42,_53,_0.08),_0_16px_68px_rgba(47,_48,_55,_0.05),_0_1px_0_rgba(255,_255,_255,_0.1)_inset] md:h-44 lg:h-60" />
          </div>
        </div>
      ),
    },
  ];
  return (
    <div className="relative w-full overflow-clip">
      <h1 className="text-4xl md:text-5xl font-light text-center pt-5 text-[#888891] tracking-tighter bg-[#0c0d0e]">Our Evolution</h1>
      <Timeline data={data} />
    </div>
  );
}



