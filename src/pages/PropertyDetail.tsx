import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, MapPin, Bed, Bath, Square, Calendar, Share2, Heart, Phone, Mail, MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const PropertyDetail = () => {
  const { id } = useParams();
  const [currentImage, setCurrentImage] = useState(0);
  const [showContactForm, setShowContactForm] = useState(false);

  // Mock property data - in real app, fetch based on ID
  const property = {
    id: 1,
    title: 'Modern Luxury Villa',
    location: 'Beverly Hills, CA',
    price: '$2,500,000',
    type: 'For Sale',
    beds: 4,
    baths: 3,
    sqft: '3,200',
    yearBuilt: '2020',
    lotSize: '0.5 acres',
    description: 'This stunning modern luxury villa offers the perfect blend of contemporary design and comfortable living. Located in the prestigious Beverly Hills area, this property features high-end finishes, an open floor plan, and breathtaking views. The home includes a gourmet kitchen with premium appliances, spacious bedrooms with en-suite bathrooms, and a beautiful outdoor entertaining area with a pool and spa.',
    features: [
      'Gourmet Kitchen',
      'Swimming Pool',
      'Home Theater',
      'Wine Cellar',
      'Smart Home Technology',
      'Three-Car Garage',
      'Outdoor Kitchen',
      'Panoramic Views',
    ],
    images: [
      'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/1029599/pexels-photo-1029599.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=1200',
    ],
    agent: {
      name: 'Sarah Johnson',
      title: 'Senior Real Estate Agent',
      phone: '+1 (555) 123-4567',
      email: 'sarah@lenzohomes.com',
      image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=300',
    },
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Back Button */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Link
            to="/properties"
            className="inline-flex items-center text-lenzo-blue hover:text-lenzo-blue/80 transition-colors"
          >
            <ArrowLeft size={20} className="mr-2" />
            Back to Properties
          </Link>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Image Gallery */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="bg-white rounded-xl shadow-lg overflow-hidden"
            >
              <div className="relative">
                <img
                  src={property.images[currentImage]}
                  alt={property.title}
                  className="w-full h-96 object-cover"
                />
                <div className="absolute top-4 left-4">
                  <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                    property.type === 'For Sale' 
                      ? 'bg-lenzo-yellow text-lenzo-blue' 
                      : 'bg-lenzo-blue text-white'
                  }`}>
                    {property.type}
                  </span>
                </div>
                <div className="absolute top-4 right-4 flex space-x-2">
                  <button className="p-2 bg-white/80 rounded-full hover:bg-white transition-colors">
                    <Share2 size={18} className="text-gray-600" />
                  </button>
                  <button className="p-2 bg-white/80 rounded-full hover:bg-white transition-colors">
                    <Heart size={18} className="text-gray-600 hover:text-red-500" />
                  </button>
                </div>
              </div>
              
              <div className="p-4">
                <div className="grid grid-cols-4 gap-2">
                  {property.images.map((image, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentImage(index)}
                      className={`relative rounded-lg overflow-hidden ${
                        currentImage === index ? 'ring-2 ring-lenzo-blue' : ''
                      }`}
                    >
                      <img
                        src={image}
                        alt={`View ${index + 1}`}
                        className="w-full h-20 object-cover"
                      />
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Property Details */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white rounded-xl shadow-lg p-6"
            >
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h1 className="text-3xl font-bold text-gray-900 mb-2">
                    {property.title}
                  </h1>
                  <div className="flex items-center text-gray-600 mb-4">
                    <MapPin size={20} className="mr-2" />
                    <span className="text-lg">{property.location}</span>
                  </div>
                </div>
                <div className="text-3xl font-bold text-lenzo-blue">
                  {property.price}
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
                <div className="text-center">
                  <Bed size={24} className="mx-auto text-lenzo-blue mb-2" />
                  <div className="text-2xl font-bold text-gray-900">{property.beds}</div>
                  <div className="text-gray-600">Bedrooms</div>
                </div>
                <div className="text-center">
                  <Bath size={24} className="mx-auto text-lenzo-blue mb-2" />
                  <div className="text-2xl font-bold text-gray-900">{property.baths}</div>
                  <div className="text-gray-600">Bathrooms</div>
                </div>
                <div className="text-center">
                  <Square size={24} className="mx-auto text-lenzo-blue mb-2" />
                  <div className="text-2xl font-bold text-gray-900">{property.sqft}</div>
                  <div className="text-gray-600">Sq Ft</div>
                </div>
                <div className="text-center">
                  <Calendar size={24} className="mx-auto text-lenzo-blue mb-2" />
                  <div className="text-2xl font-bold text-gray-900">{property.yearBuilt}</div>
                  <div className="text-gray-600">Year Built</div>
                </div>
              </div>

              <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Description</h2>
                <p className="text-gray-700 leading-relaxed">
                  {property.description}
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Features</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {property.features.map((feature, index) => (
                    <div key={index} className="flex items-center">
                      <div className="w-2 h-2 bg-lenzo-yellow rounded-full mr-3"></div>
                      <span className="text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Agent Card */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="bg-white rounded-xl shadow-lg p-6"
            >
              <h3 className="text-xl font-bold text-gray-900 mb-4">Contact Agent</h3>
              
              <div className="flex items-center mb-4">
                <img
                  src={property.agent.image}
                  alt={property.agent.name}
                  className="w-16 h-16 rounded-full object-cover mr-4"
                />
                <div>
                  <h4 className="font-semibold text-gray-900">{property.agent.name}</h4>
                  <p className="text-gray-600 text-sm">{property.agent.title}</p>
                </div>
              </div>

              <div className="space-y-3 mb-6">
                <div className="flex items-center">
                  <Phone size={18} className="text-lenzo-blue mr-3" />
                  <span className="text-gray-700">{property.agent.phone}</span>
                </div>
                <div className="flex items-center">
                  <Mail size={18} className="text-lenzo-blue mr-3" />
                  <span className="text-gray-700">{property.agent.email}</span>
                </div>
              </div>

              <div className="space-y-3">
                <button className="w-full bg-lenzo-blue text-white py-3 rounded-lg hover:bg-lenzo-blue/90 transition-colors font-semibold">
                  Call Now
                </button>
                <button
                  onClick={() => setShowContactForm(!showContactForm)}
                  className="w-full border-2 border-lenzo-blue text-lenzo-blue py-3 rounded-lg hover:bg-lenzo-blue hover:text-white transition-colors font-semibold"
                >
                  Send Message
                </button>
              </div>

              {showContactForm && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className="mt-6 pt-6 border-t border-gray-200"
                >
                  <form className="space-y-4">
                    <input
                      type="text"
                      placeholder="Your Name"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-lenzo-blue focus:border-transparent"
                    />
                    <input
                      type="email"
                      placeholder="Your Email"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-lenzo-blue focus:border-transparent"
                    />
                    <input
                      type="tel"
                      placeholder="Your Phone"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-lenzo-blue focus:border-transparent"
                    />
                    <textarea
                      placeholder="Your Message"
                      rows={4}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-lenzo-blue focus:border-transparent"
                    ></textarea>
                    <button
                      type="submit"
                      className="w-full bg-lenzo-yellow text-lenzo-blue py-2 rounded-lg hover:bg-yellow-400 transition-colors font-semibold"
                    >
                      Send Message
                    </button>
                  </form>
                </motion.div>
              )}
            </motion.div>

            {/* Schedule Tour */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="bg-lenzo-blue text-white rounded-xl p-6"
            >
              <h3 className="text-xl font-bold mb-4">Schedule a Tour</h3>
              <p className="text-gray-200 mb-4">
                See this property in person. Schedule a private tour today.
              </p>
              <button className="w-full bg-lenzo-yellow text-lenzo-blue py-3 rounded-lg hover:bg-yellow-400 transition-colors font-semibold">
                Book Tour
              </button>
            </motion.div>

            {/* Mortgage Calculator */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="bg-white rounded-xl shadow-lg p-6"
            >
              <h3 className="text-xl font-bold text-gray-900 mb-4">Mortgage Calculator</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Home Price
                  </label>
                  <input
                    type="text"
                    value="$2,500,000"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-lenzo-blue focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Down Payment
                  </label>
                  <input
                    type="text"
                    placeholder="$500,000"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-lenzo-blue focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Interest Rate
                  </label>
                  <input
                    type="text"
                    placeholder="6.5%"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-lenzo-blue focus:border-transparent"
                  />
                </div>
                <button className="w-full bg-lenzo-blue text-white py-2 rounded-lg hover:bg-lenzo-blue/90 transition-colors font-semibold">
                  Calculate
                </button>
                <div className="text-center pt-2">
                  <div className="text-sm text-gray-600">Estimated Monthly Payment</div>
                  <div className="text-2xl font-bold text-lenzo-blue">$12,847</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertyDetail;