import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, Github, Linkedin, Dribbble, Instagram, Twitter, MessageCircle } from 'lucide-react';
import emailjs from '@emailjs/browser';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [loading, setLoading] = useState(false);


  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    emailjs.send(
      'service_rw1zmzs',
    'template_dsntn58',
    {
      name: formData.name,
      email: formData.email,
      subject: formData.subject,
      message: formData.message,
    },
      'MwYsPJr1EZW92GNIm'
    )
    .then(() => {
      alert('Message sent successfully!');
setFormData({
  name: '',
  email: '',
  subject: '',
  message: ''
});
    })
.catch((error) => {
  console.error(error);
    alert('Failed to send message. Please try again.');
})
.finally(() => {
  setLoading(false);
})
  };

  const contactMethods = [
    {
      icon: Mail,
      title: 'Email Me',
      description: 'adarshns.raj@gmail.com',
      color: 'from-purple-500 to-pink-500',
      num: 2
    },
    {
      icon: Phone,
      title: 'Call Me',
      description: '+91 9539331068',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: MapPin,
      title: 'Visit Me',
      description: 'Malappuram, Kerala 📍',
      color: 'from-orange-500 to-red-500'
    },
    {
      icon: MessageCircle,
      title: 'Live Chat',
      description: 'Available 9AM - 6PM',
      color: 'from-green-500 to-emerald-500'
    }
  ];

  const socialLinks = [
    { icon: Github, link: 'https://github.com/adarshs-dev', label: 'Github', color: 'hover:bg-gray-800' },
    { icon: Linkedin, link: 'https://www.linkedin.com/in/adarsh-web-dev/', label: 'LinkedIn', color: 'hover:bg-blue-600' },
    { icon: Mail, link: '#', label: 'Dribbble', color: 'hover:bg-pink-500' },
    { icon: Instagram, link: 'https://www.instagram.com/_ada.rshhh___/', label: 'Instagram', color: 'hover:bg-gradient-to-r hover:from-purple-500 hover:to-pink-500' },
    { icon: Twitter, link: '#', label: 'Twitter', color: 'hover:bg-sky-500' }
  ];

  return (
    <div id='contact' className="min-h-screen  px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-20">
          <div className="inline-block mb-6">
            <span className="px-6 py-2 bg-yellow-100 text-yellow-600 rounded-full text-sm font-bold tracking-wide">
              CONTACT
            </span>
          </div>
          <h1 className="text-6xl md:text-7xl font-black mb-6">
            Let's <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500">Talk</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Have an exciting project or opportunity? I'd love to hear from you!
          </p>
        </div>

        {/* Contact Methods Grid */}
        <div className="grid md:grid-cols-4 gap-6 mb-20">
          {contactMethods.map((method, i) => (
            <a
              key={i}
              href={method.link}
              className="group relative bg-[#111] p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden hover:-translate-y-2"
            >
              <div className={`absolute inset-0 bg-linear-to-br ${method.color} opacity-0 group-hover:opacity-10 transition-opacity`}></div>
              <div className={`w-16 h-16 bg-linear-to-br ${method.color} rounded-2xl flex items-center justify-center mb-6 transform group-hover:scale-110 group-hover:rotate-6 transition-all`}>
                <method.icon className="text-white" size={28} />
              </div>
              <h3 className="text-lg font-bold mb-2 text-gray-300">{method.title}</h3>
              <p className="text-sm">{method.description}</p>
            </a>
          ))}
        </div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-5 gap-12 mb-20">
          {/* Contact Form - Takes 3 columns */}
          <div className="lg:col-span-3">
            <div className="bg-[#111] rounded-3xl shadow-xl p-10">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full"></div>
                <h2 className="text-3xl font-bold">Send a Message</h2>
              </div>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-bold text-gray-200 mb-2 ml-1">FULL NAME</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="John Doe"
                      className="w-full px-6 py-4 bg-gray-900 border-2 border-transparent rounded-xl focus:bg-gray-500 focus:border-yellow-400 focus:outline-none transition-all"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-gray-200 mb-2 ml-1">EMAIL ADDRESS</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="john@example.com"
                                            className="w-full px-6 py-4 bg-gray-900 border-2 border-transparent rounded-xl focus:bg-gray-500 focus:border-yellow-400 focus:outline-none transition-all"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-200 mb-2 ml-1">SUBJECT</label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="What's this about?"
                                           className="w-full px-6 py-4 bg-gray-900 border-2 border-transparent rounded-xl focus:bg-gray-500 focus:border-yellow-400 focus:outline-none transition-all"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-200 mb-2 ml-1">MESSAGE</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell me about your project..."
                    rows="6"
                                          className="w-full px-6 py-4 bg-gray-900 border-2 border-transparent rounded-xl focus:bg-gray-500 focus:border-yellow-400 focus:outline-none transition-all"
                    required
                  ></textarea>
                </div>

                <button
                type="submit"
                disabled={loading}
                className="w-full bg-black text-white py-5 rounded-xl font-bold flex items-center justify-center gap-3 hover:scale-95 transition"
              >
                <Send size={22} />
                {loading ? 'Sending...' : 'SEND MESSAGE'}
              </button>
              </form>
            </div>
          </div>

          {/* Sidebar - Takes 2 columns */}
          <div className="lg:col-span-2 space-y-8">
            {/* Social Media */}
            <div className="bg-[#111] rounded-3xl p-8 shadow-xl">
              <h3 className="text-2xl font-bold mb-6">Follow Me</h3>
              <div className="grid grid-cols-5 gap-3">
                {socialLinks.map((social, i) => (
                  <a
                    key={i}
                    href={social.link}
                    className={`aspect-square bg-gray-300 rounded-xl flex items-center justify-center text-gray-700 ${social.color} transition-all hover:text-white hover:scale-110`}
                    title={social.label}
                  >
                    <social.icon size={25} />
                  </a>
                ))}
              </div>
            </div>

            {/* Availability */}
            <div className="bg-[#111] rounded-3xl p-8 shadow-xl">
              <h3 className="text-2xl font-bold mb-4">Availability</h3>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                <span className="font-semibold text-green-600">Available for projects</span>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                Currently accepting new freelance projects and collaborations. Response time: 24-48 hours.
              </p>
            </div>
          </div>
        </div>

       
      </div>
    </div>
  );
}