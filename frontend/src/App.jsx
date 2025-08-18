import { BrowserRouter, Routes ,Route} from "react-router-dom";

import Homepage from "../components/Homepage/Homepage.jsx";

import { Services } from "../components/StickyRevealDemo.jsx";
import RoundedNav from "../components/RoundedNav.jsx";
import Mission from "../components/Mission.jsx";
import Footer from "../components/Footer/Footer.jsx";

import OverlayCards from "../components/OverlakeArts/OverlayCards.jsx";
import PanelServices from "../components/WeProvide/WeProvide.jsx";
import ContactForm from "../components/ContactForm/ContactForm.jsx";
import Service from "../components/Services/Services.jsx";
import { AboutHeading } from "../components/AboutPage/AboutPage.jsx";
import { TimelineMain } from "../components/AboutPage/TimelineMain.jsx";
import AboutUs from "../components/AboutUs/AboutUs.jsx";

import { Provide } from "../components/WeProvide/InteractiveWeProvide.jsx";
import ProductGrid from "../components/CoreValues/CoreValue.jsx";
  
export default function App() {
  return (
    
    <BrowserRouter>
        <Routes>
              <Route path="/" element={ [<RoundedNav/>,<Homepage />,<ProductGrid/>,<AboutUs/>,<Mission/>,<OverlayCards/>,<Service/>,<Provide/>,<Footer/>]}/>
              <Route path="/services" element={[<RoundedNav/>,<Services />,<Footer/>]} />
              <Route path="/contact" element={[<RoundedNav/>,<ContactForm />,<Footer/>]} />
               <Route path="/about" element={[<RoundedNav/>,<AboutHeading />,<TimelineMain/>,<Footer/>]} />
        </Routes>
    </BrowserRouter>
  
  );
}