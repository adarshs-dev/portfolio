import React, { useEffect, useRef } from 'react';
import { Briefcase, Calendar, Download } from 'lucide-react';
import '../../styles/scrollAnimation.css'
import ContactPage from '../contact/ContactPage';

export default function ExperiencePage() {


  const headerRef = useRef(null);
const cardRefs = useRef([]);
const ctaRef = useRef(null);

useEffect(() => {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('scroll-show');
        }
      });
    },
    { threshold: 0.2 }
  );

  if (headerRef.current) observer.observe(headerRef.current);
  if (ctaRef.current) observer.observe(ctaRef.current);

  cardRefs.current.forEach((card, index) => {
    if (card) {
      setTimeout(() => {
        observer.observe(card);
      }, index * 150);
    }
  });

  return () => observer.disconnect();
}, []);



  const experience = [
    {
      year: '2024',
      title: 'Full Stack Developer',
      company: 'Mashup Stack, Kochi',
      description: 'Built a full-stack concert booking web application with secure user authentication, event listings, and ticket booking functionality.'
    },
    {
      year: '2024',
      title: 'C Program Workshop',
      company: 'Brototype',
      description: 'Attended 3 months workshop of C programming at Brototype on 2024.'
    },
  ];

  return (

    <>
    <div className="min-h-screen bg-white py-16 px-8">
      <div className="max-w-6xl mx-auto">
        {/* Page Header */}
        <div ref={headerRef}
  className="text-center mb-16 scroll-hidden">
          <h2 className="text-6xl font-black text-gray-800 mb-4">
            WORK <span className="text-yellow-500">EXPERIENCE</span>
          </h2>
          <div className="w-24 h-1 bg-yellow-500 mx-auto mb-6"></div>
          <p className="text-gray-600 max-w-2xl mx-auto">
            My professional journey and career milestones
          </p>
        </div>

        {/* Experience Section */}
        <div className="mb-20">
          <div className="flex items-center gap-3 mb-12">
            <div className="w-12 h-12 bg-gradient-to-b from-yellow-400 to-orange-500 rounded-full flex items-center justify-center">
              <Briefcase className="text-white" size={24} />
            </div>
            <h3 className="text-3xl font-bold">PROFESSIONAL EXPERIENCE</h3>
          </div>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-yellow-200"></div>

            <div className="space-y-8">
              {experience.map((exp, i) => (
                <div key={i} 
                ref={(el) => (cardRefs.current[i] = el)}
                className="relative pl-20">
                  {/* Timeline Dot */}
                  <div className="absolute left-3 top-2 w-6 h-6 bg-yellow-500 rounded-full border-4 border-white shadow-lg"></div>
                  
                  <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all border-l-4 border-yellow-500">
                    <div className="flex items-center gap-3 mb-3">
                      <Calendar className="text-yellow-500" size={20} />
                      <span className="text-yellow-500 font-bold">{exp.year}</span>
                    </div>
                    <h4 className="text-2xl font-bold mb-2">{exp.title}</h4>
                    <p className="text-gray-500 font-semibold mb-4">{exp.company}</p>
                    <p className="text-gray-600 leading-relaxed">{exp.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        
      </div>
    </div>
<ContactPage/>
    </>
  );
}