import React from "react";
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import { Link } from "react-router-dom";


export default function Footer() {
  return (
    // <footer className="bg-[#0c0d0e] text-white relative overflow-hidden">
        <footer className="bg-[#0f172a] text-white relative overflow-hidden">
  
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
          backgroundSize: '20px 20px'
        }}></div>
      </div>
      
     
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 pt-20 pb-12">
   
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 mb-16">
        
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-6">
              <div className="flex items-center space-x-4">
                <div className="w-20 h-14 rounded-xl flex items-center justify-center">
                  <img
                    src="/svglogoplane.png"
                    alt="Logo"
                    className="w-20 h-12 rounded-lg object-cover"
                  />
                </div>
                <h2 className="text-xl font-bold tracking-tight">
                  Electcare
                </h2>
              </div>
              <p className="text-gray-300 text-lg leading-relaxed max-w-md">
                Powering tomorrow with innovative electrical solutions. Your trusted partner for all electrical needs.
              </p>
            </div>
            
            {/* Contact Info */}
            <div className="space-y-4">
              <div className="group">
                <a 
                  href="mailto:info@svgelectric.com" 
                  className="flex items-center space-x-4 text-gray-300 hover:text-white transition-all duration-300 group-hover:translate-x-1"
                >
                  <div className="w-10 h-10 bg-gray-900 rounded-lg flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all duration-300">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <span className="font-medium">info@svgelectric.com</span>
                </a>
              </div>
              <div className="group">
                <a 
                  href="tel:+918870719804" 
                  className="flex items-center space-x-4 text-gray-300 hover:text-white transition-all duration-300 group-hover:translate-x-1"
                >
                  <div className="w-10 h-10 bg-gray-900 rounded-lg flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all duration-300">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <span className="font-medium">+91 82307 19804</span>
                </a>
              </div>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-12">
            {/* Quick Links */}
            <div className="space-y-6">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider relative">
                Navigation
                <div className="absolute -bottom-2 left-0 w-8 h-0.5 bg-white"></div>
              </h3>
              <nav className="space-y-4">
                {[
                  { to: "/", label: "Home" },
                  { to: "/about", label: "About Us" },
                  { to: "/services", label: "Services" },
                  { to: "/contact", label: "Contact" }
                ].map((link, index) => (
                  <Link 
                  onClick={() => window.scrollTo({ top: 0, behavior: "instant" })}
                    key={index}
                    to={link.to} 
                    className="block text-gray-400 hover:text-white transition-all duration-300 hover:translate-x-2 font-medium"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
            </div>

            

            {/* Social & Legal */}
            <div className="space-y-6">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider relative">
                Connect
                <div className="absolute -bottom-2 left-0 w-8 h-0.5 bg-white"></div>
              </h3>
              
              {/* Social Media */}
              <div className="flex space-x-3">
                {[
                  { icon: FaFacebookF, href: "#", label: "Facebook" },
                  { icon: FaTwitter, href: "#", label: "Twitter" },
                  { icon: FaInstagram, href: "#", label: "Instagram" },
                  { icon: FaLinkedinIn, href: "#", label: "LinkedIn" }
                ].map((social, index) => (
                  <a 
                    key={index}
                    href={social.href} 
                    className="w-10 h-10 bg-gray-900 hover:bg-white hover:text-black transition-all duration-300 flex items-center justify-center rounded-lg group hover:scale-110"
                    aria-label={social.label}
                    target="_blank"
                  >
                    <social.icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
              
              {/* Legal Links */}
              <nav className="space-y-4 pt-4">
                {[
                  "Privacy Policy",
                  "Terms of Service",
                  "Cookie Policy"
                ].map((link, index) => (
                  <a 
                    key={index}
                    href="#" 
                    className="block text-gray-400 hover:text-white transition-all duration-300 hover:translate-x-2 font-medium text-sm"
                  >
                    {link}
                  </a>
                ))}
              </nav>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
            <p className="text-gray-400 text-sm font-medium">
              &copy; {new Date().getFullYear()} Electcare. All rights reserved.
            </p>
            <p className="text-gray-500 text-xs">
              Designed with ⚡ for the future
            </p>
          </div>
        </div>
      </div>

      {/* Bottom accent line */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-white to-transparent opacity-20"></div>
    </footer>
  );
}