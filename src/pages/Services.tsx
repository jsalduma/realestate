import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Home, Key, TrendingUp, Users, Shield, Calculator, Search, FileText, Handshake } from 'lucide-react';

const Services = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const services = [
    {
      icon: Home,
      title: 'Property Sales',
      description: 'Expert guidance through the entire buying and selling process with comprehensive market insights and personalized service.',
      features: ['Market Analysis', 'Property Valuation', 'Negotiation Support', 'Closing Assistance'],
    },
    {
      icon: Key,
      title: 'Property Rentals',
      description: 'Find the perfect rental property or efficiently manage your investment properties with our comprehensive rental services.',
      features: ['Tenant Screening', 'Lease Management', 'Property Maintenance', 'Rent Collection'],
    },
    {
      icon: TrendingUp,
      title: 'Investment Consulting',
      description: 'Strategic advice for real estate investments to maximize your returns and build long-term wealth through property.',
      features: ['ROI Analysis', 'Market Trends', 'Portfolio Planning', 'Risk Assessment'],
    },
    {
      icon: Users,
      title: 'Property Management',
      description: 'Comprehensive property management services for landlords and investors to maximize returns and minimize hassles.',
      features: ['24/7 Support', 'Maintenance Coordination', 'Financial Reporting', 'Tenant Relations'],
    },
    {
      icon: Shield,
      title: 'Legal Support',
      description: 'Professional legal assistance for all your real estate transactions to ensure smooth and secure property deals.',
      features: ['Contract Review', 'Title Services', 'Dispute Resolution', 'Compliance Support'],
    },
    {
      icon: Calculator,
      title: 'Market Analysis',
      description: 'Detailed market reports and property valuations for informed decision-making in your real estate investments.',
      features: ['Comparative Analysis', 'Price Trends', 'Investment Projections', 'Market Reports'],
    },
  ];

  const process = [
    {
      icon: Search,
      title: 'Discovery',
      description: 'We start by understanding your needs, preferences, and goals to create a personalized strategy.',
    },
    {
      icon: FileText,
      title: 'Planning',
      description: 'Our team develops a comprehensive plan tailored to your specific requirements and timeline.',
    },
    {
      icon: Handshake,
      title: 'Execution',
      description: 'We execute the plan with precision, keeping you informed every step of the way.',
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-lenzo-blue text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Our Services
            </h1>
            <p className="text-xl text-gray-200 max-w-3xl mx-auto leading-relaxed">
              Comprehensive real estate services designed to meet all your property needs, 
              from buying and selling to investment and management.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              What We Offer
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Professional services tailored to your real estate needs
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100"
              >
                <div className="flex items-center justify-center w-16 h-16 bg-lenzo-blue/10 rounded-xl mb-4">
                  <service.icon size={32} className="text-lenzo-blue" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-600 leading-relaxed mb-4">
                  {service.description}
                </p>
                <ul className="space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-sm text-gray-600">
                      <div className="w-2 h-2 bg-lenzo-yellow rounded-full mr-3"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Process
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              A streamlined approach to delivering exceptional results
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {process.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="text-center"
              >
                <div className="flex items-center justify-center w-20 h-20 bg-lenzo-blue rounded-full mb-6 mx-auto">
                  <step.icon size={32} className="text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {step.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-lenzo-blue text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Get Started?
            </h2>
            <p className="text-xl text-gray-200 mb-8 max-w-2xl mx-auto">
              Contact us today to discuss your real estate needs and discover how we can help you achieve your goals.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-lenzo-yellow text-lenzo-blue px-8 py-3 rounded-lg font-semibold hover:bg-yellow-400 transition-colors">
                Contact Us Today
              </button>
              <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-lenzo-blue transition-colors">
                Schedule Consultation
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Services;