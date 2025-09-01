import React from 'react';
import Hero from '../components/Hero';
import FeaturedProperties from '../components/FeaturedProperties';
import Services from '../components/ServicesSection';
import Stats from '../components/Stats';
import Testimonials from '../components/Testimonials';
import Newsletter from '../components/Newsletter';

const Home = () => {
  return (
    <div>
      <Hero />
      <Stats />
      <FeaturedProperties />
      <Services />
      <Testimonials />
      <Newsletter />
    </div>
  );
};

export default Home;