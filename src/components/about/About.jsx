import React, { useState } from 'react';
import { Zap, Code, Palette, Camera, Award, Coffee, Users, TrendingUp } from 'lucide-react';
import profile from '../../assets/profile.png'
// import SkillsPage from '../../pages/skills/SkillsPage';


export default function About() {
  const [activeSection, setActiveSection] = useState('about');

  return (
    <>
    <div className="min-h-screen ">
    

      {/* Main Content */}
      <div id='section' className="container mx-auto px-6 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Left Column - Profile Card */}
          <di className="lg:col-span-1">
            <div className="bg-white rounded-3xl shadow-xl p-8 sticky top-8">
              <div className="relative mb-6">
                <div className="w-48 h-48 mx-auto rounded-full overflow-hidden border-8 border-amber-100">
                  <img
                    src={profile}
                    alt="Profile"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-black text-white px-6 py-2 rounded-full">
                  <span className="font-bold text-sm">Available for Hire</span>
                </div>
              </div>
              
              <div className="text-center mt-8 mb-6">
                <h2 className="text-2xl text-yellow-500 mb-2 font-bold">ADARSH S</h2>
                <p className="text-gray-500 font-semibold">Creative Developer & Designer</p>
                <p className="text-sm text-gray-500 mt-2">Based in San Francisco, CA</p>
              </div>

              <div className="space-y-3 mb-6">
                <div className="flex items-center gap-3 text-sm">
                  <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center">
                    <Coffee className="w-5 h-5 text-purple-600" />
                  </div>
                  <div>
                    <div className="font-bold">Coffee Enthusiast</div>
                    <div className="text-xs text-gray-500">Fueled by espresso</div>
                  </div>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center">
                    <Zap className="w-5 h-5 text-indigo-600" />
                  </div>
                  <div>
                    <div className="font-bold">Fast Learner</div>
                    <div className="text-xs text-gray-500">Always exploring</div>
                  </div>
                </div>
              </div>

              <button className="w-full bg-black text-white py-3 rounded-xl font-bold hover:shadow-lg transition-shadow">
                Download Resume
              </button>
            </div>
          </di>

          {/* Right Column - Main Content */}
          <div className="lg:col-span-2">
            {/* About Section */}
            <div className="bg-white rounded-3xl shadow-xl p-10 mb-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-yellow-500 rounded-2xl flex items-center justify-center">
                  <Users className="w-6 h-6 text-white" />
                </div>
                <h1 className="text-4xl font-black">About Me</h1>
              </div>

              <p className="text-gray-700 leading-relaxed mb-4">
                Hey there! I'm a passionate <span className="font-bold text-yellow-600">creative developer</span> who loves bringing ideas to life through code and design. With a background in both computer science and visual arts, I bridge the gap between functionality and aesthetics.
              </p>

              <p className="text-gray-700 leading-relaxed mb-6">
                I specialize in creating seamless digital experiences that not only look stunning but also solve real problems. Whether it's crafting intuitive user interfaces, building robust web applications, or capturing moments through my lens, I'm always chasing that perfect blend of form and function.
              </p>

              <div className="bg-linear-to-r from-yellow-50 to-yellow-100 rounded-2xl p-6 border-l-4 border-yellow-600">
                <p className="text-sm text-gray-700 italic">
                  "Design is not just what it looks like and feels like. Design is how it works." - Steve Jobs
                </p>
              </div>
            </div>

            {/* Services Grid */}
            <div className="bg-white rounded-3xl shadow-xl p-10 mb-8">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                <h2 className="text-3xl font-black">Who Am 
                  <span className='p-3 text-yellow-500'>
                    I...
                  </span>
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="group hover:scale-105 transition-transform">
                  <div className="bg-gradient-to-br from-purple-100 to-purple-50 rounded-2xl p-6 h-full">
                    <div className="w-14 h-14 bg-purple-600 rounded-xl flex items-center justify-center mb-4 group-hover:rotate-12 transition-transform">
                      <Code className="w-7 h-7 text-white" />
                    </div>
                    <h3 className="font-black text-lg mb-2">Full-Stack Development</h3>
                    <p className="text-sm text-gray-600">
                      Building scalable web applications with modern frameworks like React, Node.js, and cloud technologies. From concept to deployment.
                    </p>
                  </div>
                </div>

                <div className="group hover:scale-105 transition-transform">
                  <div className="bg-gradient-to-br from-indigo-100 to-indigo-50 rounded-2xl p-6 h-full">
                    <div className="w-14 h-14 bg-indigo-600 rounded-xl flex items-center justify-center mb-4 group-hover:rotate-12 transition-transform">
                      <Palette className="w-7 h-7 text-white" />
                    </div>
                    <h3 className="font-black text-lg mb-2">UI/UX Design</h3>
                    <p className="text-sm text-gray-600">
                      Crafting beautiful, user-centered interfaces that delight users and drive engagement. Wireframes, prototypes, and pixel-perfect designs.
                    </p>
                  </div>
                </div>

                <div className="group hover:scale-105 transition-transform">
                  <div className="bg-gradient-to-br from-pink-100 to-pink-50 rounded-2xl p-6 h-full">
                    <div className="w-14 h-14 bg-pink-600 rounded-xl flex items-center justify-center mb-4 group-hover:rotate-12 transition-transform">
                      <Camera className="w-7 h-7 text-white" />
                    </div>
                    <h3 className="font-black text-lg mb-2">Creative Photography</h3>
                    <p className="text-sm text-gray-600">
                      Capturing compelling visuals for brands and individuals. Specializing in product photography, portraits, and lifestyle content.
                    </p>
                  </div>
                </div>

                <div className="group hover:scale-105 transition-transform">
                  <div className="bg-gradient-to-br from-amber-100 to-amber-50 rounded-2xl p-6 h-full">
                    <div className="w-14 h-14 bg-amber-600 rounded-xl flex items-center justify-center mb-4 group-hover:rotate-12 transition-transform">
                      <TrendingUp className="w-7 h-7 text-white" />
                    </div>
                    <h3 className="font-black text-lg mb-2">Brand Strategy</h3>
                    <p className="text-sm text-gray-600">
                      Developing cohesive brand identities that resonate with target audiences. Logo design, brand guidelines, and marketing materials.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Stats Section */}
            <div className=" rounded-3xl shadow-xl p-10">
              <div className="text-center mb-8">
                <h2 className="text-3xl font-black text-black mb-2">By The Numbers</h2>
                <p className="text-purple-400">A snapshot of my journey</p>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                <div className="text-center">
                  <div className="bg-gradient-to-r from-yellow-200 to-yellow-300 bg-opacity-20 backdrop-blur rounded-2xl p-6 mb-2">
                    <div className="text-5xl font-black text-gray-400 mb-1">8+</div>
                    <div className="text-xs font-bold">YEARS IN TECH</div>
                  </div>
                </div>
                <div className="text-center">
                  <div className="bg-gradient-to-r from-yellow-200 to-yellow-300  bg-opacity-20 backdrop-blur rounded-2xl p-6 mb-2">
                    <div className="text-5xl font-black text-gray-400 mb-1">200+</div>
                    <div className="text-xs font-bold ">PROJECTS SHIPPED</div>
                  </div>
                </div>
                <div className="text-center">
                  <div className="bg-gradient-to-r from-yellow-200 to-yellow-300  bg-opacity-20 backdrop-blur rounded-2xl p-6 mb-2">
                    <div className="text-5xl font-black text-gray-400 mb-1">50+</div>
                    <div className="text-xs font-bold ">HAPPY CLIENTS</div>
                  </div>
                </div>
                <div className="text-center">
                  <div className="bg-gradient-to-r from-yellow-200 to-yellow-300  bg-opacity-20 backdrop-blur rounded-2xl p-6 mb-2">
                    <div className="text-5xl font-black text-gray-400 mb-1">15K</div>
                    <div className="text-xs font-bold ">CODE COMMITS</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    {/* <SkillsPage/> */}
    </>
  );
}