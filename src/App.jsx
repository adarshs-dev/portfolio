import React, { useEffect } from 'react';
import { Github, Linkedin, Mail, Instagram, Twitter } from 'lucide-react';
import profile   from './assets/mypro.png';
import './index.css';
import './scrollAnimations.css'; // Import the animations CSS
import Navbar from './components/navbar/Navbar';
import SkillsPage from './pages/skills/SkillsPage';
import TextType from './components/TextType';
import { useSmoothScroll, useScrollReveal, useFadeIn, useSlideIn } from './SmoothScroll';

export default function Portfolio() {
  // Enable smooth scroll and animations
  useSmoothScroll();
  useScrollReveal();
  useFadeIn();
  useSlideIn();

  return (
    <>
      <Navbar />
      <div className="min-h-screen flex items-center justify-center p-6 sm:p-12">
        <div className="max-w-7xl w-full relative">
          {/* Orange decorative bars */}
          <div className="hidden md:block absolute left-0 top-1/2 -translate-y-1/2 w-5 h-64 bg-linear-to-b from-yellow-400 to-orange-500 rounded-r-lg scroll-reveal"></div>
          <div className="hidden md:block absolute right-0 top-1/2 -translate-y-1/2 w-5 h-64 bg-linear-to-b from-yellow-400 to-orange-500 rounded-l-lg scroll-reveal"></div>

          {/* Responsive grid */}
          <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center px-4 sm:px-10 lg:px-16">
            
            {/* Profile Image Section */}
            <div className="relative flex flex-col justify-center items-center order-1 md:order-2 mb-10 md:mb-0 fade-in">
              {/* Decorative arcs */}
              <svg className="absolute w-[300px] sm:w-[450px] h-[300px] sm:h-[430px] sm:right-13 parallax" viewBox="0 0 400 400">
                <path
                  d="M 100 50 Q 350 50 350 200"
                  fill="none"
                  stroke="#FCD34D"
                  strokeWidth="3"
                  opacity="0.6"
                />
                <path
                  d="M 350 240 Q 350 400 100 400"
                  fill="none"
                  stroke="#FCD34D"
                  strokeWidth="3"
                  opacity="0.6"
                />
              </svg>

              {/* Profile Image */}
              <div className="relative z-10 ">
                <div className="w-56 sm:w-72 md:w-96 h-56 sm:h-72 md:h-96 rounded-full overflow-hidden  shadow-2xl relative sm:top-10 lg:mb-10 ">
                  <img
                    src={profile}
                    alt="Adarsh"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* Social Icons (horizontal for small, floating for large) */}
              <div className="flex md:hidden justify-center gap-8 mt-20 relative fade-in">
                <a
                  href="https://github.com/adarshs-dev"
                  className="w-10 h-10 bg-black rounded-full flex items-center justify-center hover:bg-green-700 transition-colors" 
                >
                  <Github size={20} className="text-white" />
                </a>
                <a
                  href="https://www.linkedin.com/in/adarsh-web-dev/"
                  className="w-10 h-10 bg-black rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors"
                >
                  <Linkedin size={20} className="text-white" />
                </a>
                <a
                  href="#"
                  className="w-10 h-10 bg-black rounded-full flex items-center justify-center hover:bg-yellow-500 transition-colors"
                >
                  <Twitter size={20} className="text-white" />
                </a>
                <a
                  href="#"
                  className="w-10 h-10 bg-black rounded-full flex items-center justify-center hover:bg-linear-to-tr from-[#f17917] via-[#ec1676] via-[#8922c5] to-[#4553ec] transition-all"
                >
                  <Instagram size={20} className="text-white" />
                </a>
                <a
                  href="adarshns.raj@gmail.com"
                  className="w-10 h-10 bg-black rounded-full flex items-center justify-center hover:bg-linear-to-r from-[#2975f0] via-[#f33a2a] via-[#F4B400] to-[#12e67f] transition-all"
                >
                  <Mail size={20} className="text-white" />
                </a>
              </div>

              {/* Floating icons (desktop only) */}
              <div className="hidden md:block absolute inset-0">
                <a
                  href="https://github.com/adarshs-dev"
                  className="absolute w-12 h-12 bg-black rounded-full flex items-center justify-center hover:bg-green-700 transition-colors fade-in"
                  style={{ top: '-1%', right: '30%' }}
                >
                  <Github size={20} className="text-white hover:bg-green-400" />
                </a>

                <a
                  href="https://www.linkedin.com/in/adarsh-web-dev/"
                  className="absolute w-12 h-12 bg-black rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors fade-in"
                  style={{ top: '18%', right: '9%' }}
                >
                  <Linkedin size={20} className="text-white" />
                </a>

                <a
                  href="#"
                  className="absolute w-12 h-12 bg-black rounded-full flex items-center justify-center hover:bg-yellow-500 transition-colors fade-in"
                  style={{ top: '45%', right: '2%' }}
                >
                  <Twitter size={20} className="text-white" />
                </a>

                <a
                  href="#"
                  className="absolute w-12 h-12 bg-black rounded-full flex items-center justify-center hover:bg-linear-to-tr from-[#f17917] via-[#ec1676] via-[#8922c5] to-[#4553ec] transition-all fade-in"
                  style={{ top: '75%', right: '8%' }}
                >
                  <Instagram size={20} className="text-white" />
                </a>

                <a
                  href="adarshns.raj@gmail.com"
                  className="absolute w-12 h-12 bg-black rounded-full flex items-center justify-center hover:bg-linear-to-r from-[#2975f0] via-[#f33a2a] via-[#F4B400] to-[#12e67f] transition-all fade-in"
                  style={{ bottom: '-7%', right: '24%' }}
                >
                  <Mail size={20} className="text-white" />
                </a>
              </div>
            </div>

            {/* Text Section */}
            <div className="space-y-8 order-2 md:order-1 text-center md:text-left slide-in-left">
              <div className='lg:mt-14'>
                <h2 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold mb-2 leading-tight flex gap-3">
                  <TextType
                    text={["I'M"]}
                    typingSpeed={150}
                    pauseDuration={100}
                    deletingSpeed={40}
                    loop={false}
                    showCursor={false}
                  />

                  <TextType
                    text={["ADARSH S"]}
                    typingSpeed={150}
                    pauseDuration={100}
                    deletingSpeed={40}
                    loop={false}
                    showCursor={true}
                    cursorCharacter=""
                    className="text-yellow-500"
                  />
                </h2>

                <div className="mx-auto md:mx-0 w-48 sm:w-64 lg:w-96 h-1.5 bg-yellow-500 mb-6 fade-in"></div>
                <p className="text-base font-semibold text-gray-800 tracking-wider fade-in">
                  FULL STACK DEVELOPER / WEB DESIGNER
                </p>
              </div>

              <p className="text-gray-700 text-base leading-relaxed max-w-lg mx-auto md:mx-0 fade-in">
                A passionate MERN Stack Developer who loves building modern, user-friendly web applications. I focus on writing clean, efficient code and creating engaging digital experiences. With a deep interest in technology and problem-solving, I'm always learning new tools and frameworks to improve my craft and deliver creative, impactful solutions that make a difference.
              </p>
            </div>
          </div>
        </div>
      </div>
      
      <SkillsPage/>
    </>
  );
}