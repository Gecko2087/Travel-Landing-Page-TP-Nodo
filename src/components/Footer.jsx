import React from 'react';
import { motion } from 'framer-motion';

const Footer = () => {
  return (
    <motion.footer
      id="contact"
      className="bg-blue-700 text-white py-6"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1 }}
    >
      <div className="container mx-auto text-center">
        <p className="text-lg font-bold mb-2">¿Listo para tu próxima aventura?</p>
        <p className="mb-4">Contáctanos y planifica el viaje de tus sueños.</p>
        <div className="mb-6">
          <motion.a
            href="mailto:contacto@travelnow.com"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            transition={{ duration: 0.3 }}
            className="bg-white text-blue-700 px-4 py-2 rounded-full font-semibold hover:bg-gray-200 transition-colors inline-block"
          >
            Enviar Correo
          </motion.a>
        </div>
        <p>© 2025 TravelNow. Todos los derechos reservados.</p>
        <div className="mt-4 flex justify-center space-x-4">
          <motion.a
            href="https://facebook.com"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.9 }}
            className="hover:text-blue-300 transition-colors"
          >
            <i className="bi bi-facebook text-2xl"></i>
          </motion.a>
          <motion.a
            href="https://twitter.com"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.9 }}
            className="hover:text-blue-300 transition-colors"
          >
            <i className="bi bi-twitter text-2xl"></i>
          </motion.a>
          <motion.a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.9 }}
            className="hover:text-blue-300 transition-colors"
          >
            <i className="bi bi-instagram text-2xl"></i>
          </motion.a>
        </div>
      </div>
    </motion.footer>
  );
};

export default Footer;
