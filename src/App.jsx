import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Facilities from './components/Facilities';
import About from './components/About';
import Services from './components/Services';
import Experience from './components/Experience';
import Trainers from './components/Trainers';
import Testimonials from './components/Testimonials';
import Blog from './components/Blog';
import Footer from './components/Footer';
import CallModal from './components/CallModal';

// Main app page — simply stacks each section in order.
export default function App() {
  const [callOpen, setCallOpen] = useState(false);

  return (
    <div className="page">
      <Navbar onOpenCall={() => setCallOpen(true)} />

      <main>
        <Hero />
        <Facilities />
        <About />
        <Services />
        <Experience />
        <Trainers />
        <Testimonials />
        <Blog />
      </main>

      <Footer onOpenCall={() => setCallOpen(true)} />

      {callOpen && <CallModal onClose={() => setCallOpen(false)} />}
    </div>
  );
}
