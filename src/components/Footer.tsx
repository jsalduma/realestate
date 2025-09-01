import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-lenzo-blue text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <img 
              src="/logo.jfif" 
              alt="LENZO Homes" 
              className="h-12 w-auto brightness-0 invert"
            />
            <p className="text-gray-300 text-sm leading-relaxed">
              LENZO Homes is your premier real estate partner, dedicated to redefining urban living through exceptional properties and unmatched service.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-300 hover:text-lenzo-yellow transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-gray-300 hover:text-lenzo-yellow transition-colors">
                <Twitter size={20} />
              </a>
              <a href="#" className="text-gray-300 hover:text-lenzo-yellow transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-gray-300 hover:text-lenzo-yellow transition-colors">
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link to="/" className="text-gray-300 hover:text-lenzo-yellow transition-colors">Home</Link></li>
              <li><Link to="/properties" className="text-gray-300 hover:text-lenzo-yellow transition-colors">Properties</Link></li>
              <li><Link to="/services" className="text-gray-300 hover:text-lenzo-yellow transition-colors">Services</Link></li>
              <li><Link to="/about" className="text-gray-300 hover:text-lenzo-yellow transition-colors">About Us</Link></li>
              <li><Link to="/contact" className="text-gray-300 hover:text-lenzo-yellow transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Our Services</h3>
            <ul className="space-y-2 text-gray-300">
              <li>Property Sales</li>
              <li>Property Rentals</li>
              <li>Property Management</li>
              <li>Investment Consulting</li>
              <li>Market Analysis</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Info</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <MapPin size={18} className="text-lenzo-yellow" />
                <span className="text-gray-300 text-sm">123 Real Estate Ave, City, State 12345</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone size={18} className="text-lenzo-yellow" />
                <span className="text-gray-300 text-sm">+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail size={18} className="text-lenzo-yellow" />
                <span className="text-gray-300 text-sm">info@lenzohomes.com</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center">
          <p className="text-gray-300 text-sm">
            © 2024 LENZO Homes. All rights reserved. | Privacy Policy | Terms of Service
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;