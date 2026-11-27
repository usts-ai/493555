import React from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import Stats from '../components/Stats';
import Services from '../components/Services';
import Catalogue from '../components/Catalogue';
import Campaigns from '../components/Campaigns';
import Timeline from '../components/Timeline';
import Waitlist from '../components/Waitlist';
import Footer from '../components/Footer';

const HomePage: React.FC = () => {
  return (
    <div className="min-h-screen overflow-x-hidden bg-white">
      <Header />
      <main>
        <Hero />
        <Stats />
        <Services />
        <Catalogue />
        <Campaigns />
        <Timeline />
        <Waitlist />
      </main>
      <Footer />
    </div>
  );
};

export default HomePage;
