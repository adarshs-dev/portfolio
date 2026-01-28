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

export default function SkillsPage() {

  const sectionRef = useRef(null);
  const skillRefs = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          sectionRef.current.classList.add('scroll-show');

          skillRefs.current.forEach((el, index) => {
            setTimeout(() => {
              el.classList.add('skill-show');
            }, index * 100);
          });
        }
      },
    {threshold: 0.3}
  );
  if (sectionRef.current) observer.observe(sectionRef.current);
  }, []);

  const skills = [
    {name: 'Html', image: html},
    {name: 'css', image: css},
    {name: 'Bootstrap', image: Bootstrap},
    {name: 'Tailwindcss', image: Tailwindcss},
    {name: 'js', image: js},
    {name: 'react', image: react},
    {name: 'Node.js', image: node},
    {name: 'express', image: express},
    {name: 'mongo', image: mongo},
    {name: 'nxtjs', image: nxtjs},
    {name: 'Redux', image: Redux},
    {name: 'Git', image: Git},
    {name: 'github', image: github},
    {name: 'canva', image: canva},
  ];

  return (
    <div>
    <div id='skills' 
    ref={sectionRef}
    className="py-16 px-4 -mt-7 mb-8">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-6xl text-center font-black text-gray-800 mb-8">
          Skills  
        </h2>
        <div className="flex flex-wrap gap-6 justify-center">
          {skills.map((skill, idx) => (
            <div
              key={idx}
              ref={(el) => (skillRefs.current[idx] = el)}
              className="skill-hidden"
            >
            <img className='w-16 h-16 object-contain' src={skill.image} alt={skill.name} />
            </div>
          ))}
          {/* <img src={react} alt="" /> */}
        </div>
      </div>
    </div>
<ProjectsPage/>
    </div>
  );
}