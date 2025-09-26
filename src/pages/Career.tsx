import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, CheckCircle, Contact, ArrowRight } from 'lucide-react';
import HeroSection from '../components/HeroSection';
import ContactFormCareer from "../components/ContactFormCareer"

interface Career {
  id: string;
  title: string;
  description: string;
}

const CareerPage: React.FC = () => {
  const [expandedSection, setExpandedSection] = useState<string | null>(null);

  const toggleSection = (section: string) => {
    setExpandedSection(expandedSection === section ? null : section);
  };

  const careers: Career[] = [
    {
      id: 'mm-consultant',
      title: 'SAP MM Consultant',
      description: 'Ready to shape the backbone of seamless procurement and inventory management? Join our team as an SAP MM Consultant. Lead the way in optimizing supply chain operations. Your expertise will ensure smooth material procurement, inventory control, and vendor collaboration through SAP solutions. Be part of revolutionizing supply chain efficiency. Elevate your career with us!',

    },
    {
      id: 'fico-consultant',
      title: 'SAP FICO Consultant',
      description: "Step into a world of financial transformation and innovation. Join our team as an SAP FICO Consultant. You can lead in optimizing financial processes, analyzing data insights, and driving strategic decisions. Your proficiency in SAP FICO will be instrumental in shaping our clients'financial landscapes. Become a driving force behind business growth.",
   
      
    },
    {
      id: 'basis-consultant',
      title: 'SAP BASIS Consultant',
      description: "Are you fascinated by the intricate workings of SAP systems? Join our team as an SAP BASIS Consultant and be at the forefront of ensuring seamless SAP operations. From system installation to performance tuning, your expertise will lay the foundation for efficient and reliable SAP landscapes. Join us in creating a robust technological ecosystem.",

      
    },
    {
      id: 'fiori-consultant',
      title: 'SAP FIORI Consultant',
      description: 'Join us as an SAP FIORI Consultant and become the driving force behind the user-centric design and seamless functionality. Your expertise in FIORI will shape the way our clients interact with SAP. Be part of revolutionizing SAP interfaces and empower businesses to thrive in the digital age. Join our team and lead the charge toward SAP excellence!',

      
    },
    {
      id: 'pp/qm-consultant',
      title: 'SAP PP/QM Consultant',
      description: 'Ready to steer manufacturing and quality management to new heights? Join us as an SAP PP/QM Consultant and play a pivotal role in optimizing production processes and ensuring impeccable product quality. Your expertise will be instrumental in shaping efficient workflows, streamlining operations, and maintaining the highest quality standards. Join our team and pave the way for manufacturing success!',
  
      
    },
    {
      id: 'hcm-consultant',
      title: 'SAP HCM Consultant',
      description: "Join us as an SAP HCM Consultant and be at the forefront of reshaping workforce management strategies. Your expertise will drive the optimization of HR processes, talent acquisition, and employee engagement through SAP solutions. Step into the future of human capital management. Make a lasting impact on businesses and their greatest asset – their people.",

      
    }
  ];

  return (
    <div>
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
          <source src="/videos/05.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Career
            </h1>
          </div>
        </div>
      </div>

      {/* Industries Overview */}
      <section className="section bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="section-title">Explore KMJ' SAP Jobs</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {careers.map((career) => (
              <div key={career.id} className="bg-white rounded-lg shadow-lg overflow-hidden">
                
                <div className="p-6">
                  <h3 className="text-xl font-bold text-black-900 mb-3">{career.title}</h3>
                  <p className="text-gray-600 mb-4">{career.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <ContactFormCareer/>

      {/* Statistics Section */}
      <section className="section bg-blue-50 py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-600 mb-2">100+</div>
              <div className="text-gray-600">Employees Served</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-600 mb-2">50+</div>
              <div className="text-gray-600">Projects Completed</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-600 mb-2">97%</div>
              <div className="text-gray-600">Client Satisfaction</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CareerPage;