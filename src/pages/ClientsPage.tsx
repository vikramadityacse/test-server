import React from 'react';
import { ArrowRight, Users, Award, Globe, TrendingUp } from 'lucide-react';

const ClientsPage: React.FC = () => {
  const clients = [
    { logo: '/photos/lotus.webp', category: 'Technology' },
    { logo: '/photos/2.webp', category: 'Technology' },
    { logo: '/photos/3.webp', category: 'Technology' },
    { logo: '/photos/4.webp', category: 'Technology' },
    { logo: '/photos/5.webp', category: 'Technology' },
    { logo: '/photos/6.webp', category: 'Technology' },
    { logo: '/photos/7.webp', category: 'Technology' },
    { logo: '/photos/8.webp', category: 'Technology' },
    { logo: '/photos/9.webp', category: 'Technology' },
    { logo: '/photos/10.webp', category: 'Technology' },
    { logo: '/photos/11.webp', category: 'Technology' },
    { logo: '/photos/12.webp', category: 'Technology' },
    { logo: '/photos/13.webp', category: 'Technology' },
    { logo: '/photos/14.webp', category: 'Technology' },
    { logo: '/photos/15.webp', category: 'Technology' },
    { logo: '/photos/16.webp', category: 'Technology' },
    { logo: '/photos/17.webp', category: 'Technology' },
    { logo: '/photos/18.webp', category: 'Technology' },
    { logo: '/photos/19.webp', category: 'Technology' },
    { logo: '/photos/20.webp', category: 'Technology' },

  ];

  const stats = [
    { icon: Users, value: '20+', label: 'Trusted Clients' },
    { icon: Globe, value: '10+', label: 'Industries Served' },
    { icon: Award, value: '97%', label: 'Success Rate' },
    { icon: TrendingUp, value: '5+', label: 'Years Experience' }
  ];

  const categories = ['All', 'Technology', 'Automotive', 'Manufacturing', 'Industrial', 'Clean Energy', 'Financial'];
  const [selectedCategory, setSelectedCategory] = React.useState('All');

  const filteredClients = selectedCategory === 'All' 
    ? clients 
    : clients.filter(client => client.category === selectedCategory);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 py-24">
        <div className="absolute inset-0 bg-black opacity-50"></div>
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute top-0 left-0 w-full h-full object-cover"
        >
          <source src="/videos/01.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <nav className="flex items-center justify-center space-x-2 text-sm text-gray-300 mb-8">
              <span className="text-blue-400 hover:text-orange-300 cursor-pointer transition-colors">Home</span>
              <ArrowRight className="w-4 h-4" />
              <span className="text-white">Clients</span>
            </nav>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Clients
            </h1>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Introduction Section */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            Explore Our <span className="text-blue-500">Client-Centric</span> Approach
          </h2>
          <p className="text-lg text-gray-600 max-w-4xl mx-auto leading-relaxed">
            We pour our commitment, passion, and integrity into crafting versatile products that seamlessly adapt to the diverse needs of various industries. 
            Our dedication to innovation ensures our solutions are future-proof, while our unwavering integrity guarantees a collaborative 
            and trustworthy partnership. Here are some of our valued clients.
          </p>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
                <stat.icon className="w-8 h-8 text-blue-600" />
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-2">{stat.value}</div>
              <div className="text-gray-600">{stat.label}</div>
            </div>
          ))}
        </div>


        {/* Clients Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
          {filteredClients.map((client, index) => (
            <div
              key={index}
              className="group bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 p-6 flex flex-col items-center justify-center min-h-[160px] hover:transform hover:-translate-y-2"
            >
              <div className="w-full h-20 bg-gray-100 rounded-lg mb-4 flex items-center justify-center overflow-hidden">
                <img
                  src={client.logo}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-2xl p-12 text-white">
            <h3 className="text-3xl font-bold mb-4">Ready to Join Our Success Stories?</h3>
            <p className="text-xl mb-8 opacity-90">
              Let's discuss how we can help transform your business with our innovative solutions.
            </p>
            <button className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-300 inline-flex items-center space-x-2">
              <span>Get Started Today</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ClientsPage;