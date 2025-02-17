import React from 'react';
import { motion } from 'framer-motion';
import vuelosImage from '../assets/vuelos.jpg';
import hotelesImage from '../assets/hoteles.jpg';
import paquetesImage from '../assets/paquetes.jpg';

const Features = () => {
  const featuresList = [
    {
      title: "Vuelos Baratos",
      description: "Encuentra las mejores ofertas en pasajes aéreos para cualquier destino.",
      image: vuelosImage
    },
    {
      title: "Hoteles Increíbles",
      description: "Hospédate en lugares únicos con tarifas preferenciales y servicio de lujo.",
      image: hotelesImage
    },
    {
      title: "Paquetes Turísticos",
      description: "Combina vuelo, hotel y actividades en un solo paquete para ahorrar tiempo y dinero.",
      image: paquetesImage
    },
  ];

  return (
    <motion.section
      id="features"
      className="py-20 bg-white"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >
      <div className="container mx-auto text-center">
        <motion.h3
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-3xl font-bold mb-8"
        >
          Nuestros Servicios
        </motion.h3>
        <div className="flex flex-wrap justify-center gap-8">
          {featuresList.map((feature, index) => (
            <motion.div
              key={index}
              className="bg-gray-50 shadow-lg rounded-lg p-6 max-w-sm w-full"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              // Efecto zoom al hover
              whileHover={{ scale: 1.05 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
            >
              <img
                src={feature.image}
                alt={feature.title}
                className="w-full h-40 object-cover rounded-md mb-4"
              />
              <h4 className="text-xl font-bold mb-2">{feature.title}</h4>
              <p>{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
};

export default Features;
