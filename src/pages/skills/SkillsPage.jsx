import React, { useEffect, useRef } from 'react';
import ProjectsPage from '../projects/ProjectsPage';
import '../../styles/scrollAnimation.css'
import react from '../../assets/react.png'
import html from '../../assets/html.png'
import css from '../../assets/css.png'
import js from '../../assets/js.png'
import node from '../../assets/node.png'
import express from '../../assets/express.png'
import mongo from '../../assets/mongo.png'
import nxtjs from '../../assets/nxtjs.jpg'
import canva from '../../assets/canva.jpg'
import Bootstrap from '../../assets/Bootstrap.jpg'
import Tailwindcss from '../../assets/Tailwindcss.jpg'
import Git from '../../assets/Git.jpg'
import github from '../../assets/github.jpg'
import Redux from '../../assets/Redux.jpg'
import Aws from '../../assets/AWS.jpg'
import Vercel from '../../assets/Vercel.jpg'
import Postman from '../../assets/Postman.jpg'
import Network from '../../assets/Network.jpg'

export default function SkillsPage() {
  const sectionRef = useRef(null);
  const elementRefs = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('skill-show');
          }
        });
      },
      { threshold: 0.1 }
    );

    elementRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const addToRefs = (el) => {
    if (el && !elementRefs.current.includes(el)) {
      elementRefs.current.push(el);
    }
  };

  const skillCategories = [
    {
      title: "Frontend Development",
      color: "from-blue-500/20 to-cyan-500/20",
      skills: [
        {name: 'React', image: react},
        {name: 'Next.js', image: nxtjs},
        {name: 'JavaScript', image: js},
        {name: 'Tailwind CSS', image: Tailwindcss},
        {name: 'HTML5', image: html},
        {name: 'CSS3', image: css},
        {name: 'Bootstrap', image: Bootstrap},
      ]
    },
    {
      title: "Backend & Database",
      color: "from-green-500/20 to-emerald-500/20",
      skills: [
        {name: 'Node.js', image: node},
        {name: 'Express', image: express},
        {name: 'MongoDB', image: mongo},
      ]
    },
    {
      title: "Tools & Others",
      color: "from-orange-500/20 to-yellow-500/20",
      skills: [
        {name: 'Git', image: Git},
        {name: 'GitHub', image: github},
        {name: 'Redux', image: Redux},
        {name: 'Canva', image: canva},
        {name: 'Postman', image: Postman},
      ]
    },
    {
      title: "Cloud & Deployement",
      color: "from-orange-500/20 to-yellow-500/20",
      skills: [
        {name: 'AWS', image: Aws},
        {name: 'Vercel', image: Vercel},
        {name: 'Network', image: Network}
      ]
    }
  ];

  return (
    <div>
      <div id='skills' ref={sectionRef} className="py-24 px-4 min-h-screen flex items-center bg-[#030303]">
        <div className="max-w-6xl mx-auto w-full">
          
          <div className="text-center mb-16 skill-hidden" ref={addToRefs}>
            <h2 className="text-5xl md:text-6xl font-black text-white mb-4 tracking-tight">
              Technical <span className="text-transparent bg-clip-text bg-linear-to-r from-yellow-400 to-orange-500">Arsenal</span>
            </h2>
            <div className="w-24 h-1.5 bg-yellow-500 mx-auto rounded-full mb-6"></div>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              A comprehensive toolkit I use to bring ideas to life, from pixel-perfect frontends to robust backend architectures.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {skillCategories.map((category, catIdx) => (
              <div 
                key={catIdx} 
                ref={addToRefs}
                className={`skill-hidden bg-[#111] border border-gray-800 rounded-3xl p-8 shadow-2xl hover:border-gray-700 transition-colors duration-300 relative overflow-hidden group`}
                style={{ transitionDelay: `${catIdx * 100}ms` }}
              >
                {/* Background ambient glow */}
                <div className={`absolute -inset-4 bg-linear-to-br ${category.color} opacity-0 group-hover:opacity-100 blur-2xl transition-opacity duration-500`}></div>
                
                <div className="relative z-10">
                  <h3 className="text-2xl font-bold text-white mb-8 pb-4 border-b border-gray-800">
                    {category.title}
                  </h3>
                  
                  <div className="grid grid-cols-2 gap-4">
                    {category.skills.map((skill, idx) => (
                      <div
                        key={idx}
                        className="flex flex-col items-center justify-center p-4 bg-black/50 backdrop-blur-xs rounded-2xl border border-gray-800/50 hover:bg-gray-600 hover:-translate-y-1 transition-all duration-300 group/skill"
                      >
                        <div className="w-12 h-12 mb-3 relative flex items-center justify-center">
                          <img 
                            className='w-10 h-10 object-contain group-hover/skill:scale-110 transition-transform duration-300' 
                            src={skill.image} 
                            alt={skill.name} 
                            loading="lazy"
                          />
                        </div>
                        <span className="text-sm font-medium text-gray-300 text-center tracking-wide">
                          {skill.name}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
          
        </div>
      </div>
      <ProjectsPage/>
    </div>
  );
}