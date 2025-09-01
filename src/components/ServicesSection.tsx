import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Home, Key, TrendingUp, Users, Shield, Calculator } from 'lucide-react';

const ServicesSection = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const services = [
    {
      icon: Home,
      title: 'Property Sales',
      description: 'Expert guidance through the entire buying and selling process with market insights.',
    },
    {
      icon: Key,
      title: 'Property Rentals',
      description: 'Find the perfect rental property or manage your investment properties efficiently.',
    },
    {
      icon: TrendingUp,
      title: 'Investment Consulting',
      description: 'Strategic advice for real estate investments to maximize your returns.',
    },
    {
      icon: Users,
      title: 'Property Management',
      description: 'Comprehensive property management services for landlords and investors.',
    },
    {
      icon: Shield,
      title: 'Legal Support',
      description: 'Professional legal assistance for all your real estate transactions.',
    },
    {
      icon: Calculator,
      title: 'Market Analysis',
      description: 'Detailed market reports and property valuations for informed decisions.',
    },
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Our Services
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Comprehensive real estate services tailored to your needs
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
            >
              <div className="flex items-center justify-center w-16 h-16 bg-lenzo-blue/10 rounded-xl mb-4">
                <service.icon size={32} className="text-lenzo-blue" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                {service.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;