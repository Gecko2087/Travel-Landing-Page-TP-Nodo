import React from 'react';
import { motion } from 'framer-motion';
import heroImage from '../assets/hero.jpg';

const Hero = () => {
  return (
    <motion.section
      id="hero"
      className="relative bg-cover bg-center bg-no-repeat flex items-center justify-center h-screen"
      style={{ backgroundImage: `url(${heroImage})` }}
      initial={{ opacity: 0 }}              // estado inicial
      animate={{ opacity: 1 }}             // estado final
      transition={{ duration: 1 }}         // duración de la animación
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black opacity-40"></div>

      {/* Contenido */}
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.3 }}
        className="relative text-center text-white p-6 max-w-2xl"
      >
        <h2 className="text-5xl font-bold mb-4">Descubre el Mundo con TravelNow</h2>
        <p className="text-xl mb-8">
          Explora destinos increíbles, ahorra en vuelos y hospédate en los mejores hoteles. 
          ¡La aventura comienza aquí!
        </p>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="bg-blue-600 py-3 px-8 rounded-full font-semibold shadow-md hover:bg-blue-700 transition-colors"
        >
          Reserva Ahora
        </motion.button>
      </motion.div>
    </motion.section>
  );
};

export default Hero;
