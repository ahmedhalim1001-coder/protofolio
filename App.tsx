/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/
import React from 'react';
import { FacebookIcon, FilmIcon, ImageIcon, InstagramIcon, TwitterIcon } from './components/icons';

const App: React.FC = () => {
  // Data for the portfolio
  const bio = "Ahmed Helmy is one of the most prominent comedians in the modern history of Egyptian cinema. Born in 1969, he graduated from the Higher Institute of Theatrical Arts. He started his career in the late 1990s and quickly rose to fame with his unique brand of situational comedy, charming persona, and relatable characters. Beyond acting, Helmy has also worked as a producer and has been a judge on the popular talent show 'Arabs Got Talent'. His films consistently top the box office, making him a beloved figure across the Arab world.";

  const filmography = [
    { title: "Zaki Chan", year: 2005, role: "Zaki" },
    { title: "Molasses (Asal Eswed)", year: 2010, role: "Masry" },
    { title: "X-Large", year: 2011, role: "Magdy" },
    { title: "Made in Egypt (Sone'a Fee Masr)", year: 2014, role: "Alaa" },
    { title: "The Passage (Al-Mamar)", year: 2019, role: "Nour (Guest)" },
    { title: "Scarecrow (Khayal Ma'ata)", year: 2019, role: "Raouf" },
    { title: "1000 Mabrouk", year: 2009, role: "Ahmed Galal" },
    { title: "Sorry to Disturb (Asef Ala Al Izaag)", year: 2008, role: "Hassan" },
  ];

  const galleryPlaceholders = [
    "On the set of 'Molasses'",
    "Premiere of 'X-Large'",
    "'Arabs Got Talent' judge panel",
    "Behind the scenes of 'Scarecrow'",
    "Receiving an award",
    "Promotional photoshoot",
  ];

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Filmography', href: '#filmography' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <div className="bg-gray-900 text-gray-300 font-sans">
      {/* Header */}
      <header className="bg-gray-900/80 backdrop-blur-sm fixed top-0 left-0 right-0 z-50">
        <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
          <a href="#" className="text-2xl font-bold text-amber-400">Ahmed Helmy</a>
          <div className="hidden md:flex space-x-6">
            {navLinks.map(link => (
              <a key={link.name} href={link.href} className="text-gray-300 hover:text-amber-400 transition-colors">{link.name}</a>
            ))}
          </div>
        </nav>
      </header>

      <main>
        {/* Hero Section */}
        <section id="home" className="h-screen flex items-center justify-center bg-black">
          <div className="text-center">
            <h1 className="text-6xl md:text-8xl font-extrabold text-white">
              Ahmed <span className="text-amber-400">Helmy</span>
            </h1>
            <p className="mt-4 text-xl md:text-2xl text-gray-400">
              Actor &middot; Comedian &middot; Producer
            </p>
            <a
              href="#filmography"
              className="mt-8 inline-block bg-amber-500 text-black font-bold py-3 px-8 rounded-lg hover:bg-amber-400 transition-transform transform hover:scale-105"
            >
              View My Work
            </a>

          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-20 bg-gray-900">
          <div className="container mx-auto px-6 max-w-4xl text-center">
            <h2 className="text-4xl font-bold text-white mb-6">About Me</h2>
            <p className="text-lg leading-relaxed text-gray-400">
              {bio}
            </p>
          </div>
        </section>

        {/* Filmography Section */}
        <section id="filmography" className="py-20 bg-black">
          <div className="container mx-auto px-6">
            <h2 className="text-4xl font-bold text-white text-center mb-12">Filmography</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {filmography.map((film, index) => (
                <div key={index} className="bg-gray-800 p-6 rounded-lg border border-gray-700 hover:border-amber-500 transition-all duration-300 transform hover:-translate-y-2">
                  <FilmIcon className="w-8 h-8 text-amber-400 mb-4" />
                  <h3 className="text-xl font-bold text-white">{film.title}</h3>
                  <p className="text-gray-400">{film.year}</p>
                  <p className="mt-2 text-sm text-gray-500">as {film.role}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
        
        {/* Gallery Section */}
        <section id="gallery" className="py-20 bg-gray-900">
          <div className="container mx-auto px-6">
            <h2 className="text-4xl font-bold text-white text-center mb-12">Gallery</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {galleryPlaceholders.map((caption, index) => (
                <div key={index} className="aspect-video bg-gray-800 rounded-lg flex flex-col justify-center items-center border-2 border-dashed border-gray-700">
                  <ImageIcon className="w-12 h-12 text-gray-600 mb-2" />
                  <p className="text-gray-500 text-sm text-center px-4">{caption}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
        
        {/* Contact Section */}
        <section id="contact" className="py-20 bg-black">
          <div className="container mx-auto px-6 max-w-2xl text-center">
            <h2 className="text-4xl font-bold text-white mb-6">Get In Touch</h2>
            <p className="text-lg text-gray-400 mb-8">
              Follow me on social media for the latest updates.
            </p>
            <div className="flex justify-center space-x-6">
              <a href="#" aria-label="Twitter" className="text-gray-400 hover:text-amber-400 transition-colors"><TwitterIcon className="w-8 h-8" /></a>
              <a href="#" aria-label="Instagram" className="text-gray-400 hover:text-amber-400 transition-colors"><InstagramIcon className="w-8 h-8" /></a>
              <a href="#" aria-label="Facebook" className="text-gray-400 hover:text-amber-400 transition-colors"><FacebookIcon className="w-8 h-8" /></a>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 py-6">
        <div className="container mx-auto px-6 text-center text-gray-500">
          <p>&copy; {new Date().getFullYear()} Ahmed Helmy. All Rights Reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
