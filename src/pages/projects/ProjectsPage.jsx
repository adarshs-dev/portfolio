import React, { useEffect, useRef, useState } from 'react';
import { ExternalLink, Github, Layers, Filter, Search, Calendar, Award, Eye } from 'lucide-react';
import ExperiencePage from '../exp/ExperiencePage';
import '../../styles/scrollAnimation.css'

export default function ProjectsPage() {
const sectionRef = useRef(null);
const cardRefs = useRef([]);

  const [activeFilter, setActiveFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const projects = [
    {
      id: 1,
      title: 'Concert Booking System',
      githubLink: 'https://github.com/adarshs-dev/WebProject',
      category: 'web',
      description: 'A modern concert booking platform where users can browse events, view concert details, and book tickets after authentication, with admin-controlled event management.',
      image: 'https://i.pinimg.com/1200x/d8/98/af/d898af51f1786f81a2cdde9a0702b500.jpg',
      tags: ['React.js', 'Node.js', 'Express.js' ,'MongoDB'],
      year: '2025',
      featured: true,
      color: 'from-blue-500 to-cyan-500'
    },
    {
      id: 2,
      title: 'Bank Bot with Blockchain',
      category: 'app',
      description: 'A blockchain-based bank bot designed to handle banking queries and transactions securely. All transaction records are stored on the blockchain to prevent tampering and improve transparency.',
      image: 'https://i.pinimg.com/1200x/1d/a2/d4/1da2d4654869be516c75e762adf3a0dc.jpg',
      tags: ['Python (Flask)', 'XML (Frontend)', 'Java'],
      year: '2024',
      featured: true,
      color: 'from-purple-500 to-pink-500'
    },
    {
      id: 3,
      title: 'Task Management Dashboard',
      githubLink: 'https://github.com/adarshs-dev/task-manage-dashboard',
      category: 'web',
      description: 'A task management dashboard that allows users to add, update, and monitor tasks with different statuses. Designed to improve workflow organization and task visibility.',
      image: 'https://i.pinimg.com/1200x/a1/11/e4/a111e4c115b1fad5aecb897a10ff214f.jpg',
      tags: ['React.js', 'Node.js', 'Express.js' ,'MongoDB'],
      year: '2025',
      featured: false,
      color: 'from-green-500 to-teal-500'
    },
    {
      id: 4,
      title: 'Mern Task Website',
      githubLink: 'https://github.com/adarshs-dev/machine-task-g3',
      category: 'web',
      description: 'Developed a MERN stack task management application with secure authentication, RESTful APIs, and a responsive frontend for managing daily tasks efficiently.',
      image: 'https://i.pinimg.com/736x/cc/b0/7c/ccb07cf64896c9de228ea5bcd9940995.jpg',
      tags: ['React.js', 'Node.js', 'Express.js' ,'MongoDB'],
      year: '2025',
      featured: false,
      color: 'from-orange-500 to-red-500'
    },
  ];

  const categories = [
    {id: 'all', name: 'All', count: projects.length},
    { id: 'web', name: 'Web Apps', count: projects.filter(p => p.category === 'web').length },
    { id: 'mobile', name: 'Mobile', count: projects.filter(p => p.category === 'mobile').length },
    { id: 'app', name: 'Applications', count: projects.filter(p => p.category === 'app').length },
    { id: 'design', name: 'Design', count: projects.filter(p => p.category === 'design').length },
  ];

  const filteredProjects = projects.filter(project => {
    const matchesFilter = activeFilter === 'all' || project.category === activeFilter;
    const matchesSearch = project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          project.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          project.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesFilter && matchesSearch;
  });
  
  const featuredProjects = projects.filter(p => p.featured);
  
  cardRefs.current = [];
  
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

  if (sectionRef.current) observer.observe(sectionRef.current);

  cardRefs.current.forEach((card, index) => {
    if (card) {
      setTimeout(() => {
        observer.observe(card);
      }, index * 120);
    }
  });

  return () => observer.disconnect();
}, [filteredProjects]); // ← was empty [], now watches filtered results


  return (
    <>
    <div id='projects' 
    ref={sectionRef}
    className="min-h-screen">
      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-8">
        {/* Header Section */}
        <div className="text-center mb-16">
         
          <h1 className="text-5xl font-black mb-4">Projects....</h1>
                      <div className="w-24 h-1.5 bg-yellow-500 mx-auto rounded-full mb-6"></div>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            A curated collection of my recent work spanning web development, mobile apps, and design projects.
          </p>
        </div>

        {/* Search and Filter Bar */}
        <div className="bg-[#112] rounded-2xl shadow-lg p-6 mb-12">
          <div className="flex items-center gap-4">
            {/* Search */}
            <div className="flex-1 relative">
              <Search size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search projects, technologies, or keywords..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:outline-none transition-colors"
              />
            </div>

            {/* Filter Buttons */}
            <div className="flex gap-2">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setActiveFilter(category.id)}
                  className={`px-5 py-3 rounded-xl font-semibold text-sm transition-all whitespace-nowrap ${
                    activeFilter === category.id
                      ? 'bg-black text-white shadow-lg'
                      : 'bg-gray-300 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {category.name} <span className="text-xs opacity-75">({category.count})</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Featured Projects Section */}
        {activeFilter === 'all' && !searchTerm && (
          <div className="mb-16">
            <div className="flex items-center gap-3 mb-8">
              <Award size={28} className="text-purple-600" />
              <h2 className="text-3xl font-black text-gray-800">Featured Projects</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {featuredProjects.slice(0, 2).map((project) => (
                <div
                  key={project.id}
                  ref={(el) => (cardRefs.current[project.id + 10] = el)}
                  className="group bg-[#111] rounded-3xl shadow-lg overflow-hidden hover:shadow-2xl transition-all hover:-translate-y-2 scroll-hidden"
                >
                  <div className="relative h-80 overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className="absolute bottom-6 left-6 right-6">
                        <div className="flex gap-3">
                         
                          <a href= {project.githubLink} className="w-12 h-12 bg-white rounded-full flex items-center justify-center hover:scale-110 transition-transform">
                            <Github size={20} className="text-gray-800" />
                          </a>
                          
                        </div>
                      </div>
                    </div>
                    <div className={`absolute top-6 right-6 bg-linear-to-r ${project.color} px-4 py-2 rounded-full`}>
                      <span className="text-white text-xs font-bold">FEATURED</span>
                    </div>
                  </div>
                  <div className="p-8">
                    <div className="flex items-center gap-3 mb-3">
                      <Calendar size={16} className="text-purple-600" />
                      <span className="text-sm font-semibold text-purple-600">{project.year}</span>
                    </div>
                    <h3 className="text-2xl font-black text-gray-300 mb-3">{project.title}</h3>
                    <p className="text-sm text-gray-400 leading-relaxed mb-4">{project.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag, i) => (
                        <span
                          key={i}
                          className="text-xs font-semibold px-3 py-1 bg-gray-100 text-gray-700 rounded-full"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* All Projects Grid */}
        <div>
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-black text-gray-800">
              {activeFilter === 'all' ? 'All Projects' : categories.find(c => c.id === activeFilter)?.name}
            </h2>
            <span className="text-sm text-gray-500">
              Showing {filteredProjects.length} {filteredProjects.length === 1 ? 'project' : 'projects'}
            </span>
          </div>

          {filteredProjects.length === 0 ? (
            <div className="bg-white rounded-3xl shadow-lg p-16 text-center">
              <Filter size={48} className="text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-800 mb-2">No projects found</h3>
              <p className="text-gray-600">Try adjusting your search or filter criteria</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {filteredProjects.map((project, index) => (
                <div
                  key={project.id}
                  ref={(el) => (cardRefs.current[index] = el)}
                  className="group bg-[#111] rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all hover:-translate-y-2"
                >
                  <div className="relative h-56 overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className="absolute bottom-4 left-4 right-4 flex justify-center gap-2">
                        
                        <a href={project.githubLink} className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:scale-110 transition-transform">
                          <Github size={18} className="text-gray-800" />
                        </a>
                        
                      </div>
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-xs font-semibold text-purple-600">{project.year}</span>
                      {project.featured && (
                        <span className={`text-xs font-bold px-2 py-1 bg-gradient-to-r ${project.color} text-white rounded-full`}>
                          ★
                        </span>
                      )}
                    </div>
                    <h3 className="text-xl font-black text-gray-300 mb-2">{project.title}</h3>
                    <p className="text-xs text-gray-400 leading-relaxed mb-4 line-clamp-2">{project.description}</p>
                    <div className="flex flex-wrap gap-1">
                      {project.tags.slice(0, 4).map((tag, i) => (
                        <span
                          key={i}
                          className="text-xs font-semibold px-2 py-1 bg-gray-100 text-gray-700 rounded-full"
                        >
                          {tag}
                        </span>
                      ))}
                      {project.tags.length > 4 && (
                        <span className="text-xs font-semibold px-2 py-1 bg-gray-100 text-gray-700 rounded-full">
                          +{project.tags.length - 4}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* CTA Section */}
        {/* <div className="mt-16 bg-gradient-to-br from-purple-600 to-blue-600 rounded-3xl shadow-lg p-12 text-center">
          <h3 className="text-4xl font-black text-white mb-4">
            Have a Project in Mind?
          </h3>
          <p className="text-purple-100 text-lg mb-8 max-w-2xl mx-auto">
            Let's collaborate and bring your ideas to life. I'm always excited to work on new and challenging projects.
          </p>
          <button className="bg-white text-purple-600 font-bold px-8 py-4 rounded-full hover:scale-105 transition-transform shadow-lg">
            Start a Conversation →
          </button>
        </div> */}
      </div>
    </div>
    <ExperiencePage/>
    </>
  );
}