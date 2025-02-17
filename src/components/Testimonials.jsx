import React from 'react';
import { motion } from 'framer-motion';
import testi1 from '../assets/testi1.jpg';
import testi2 from '../assets/testi2.jpg';
import testi3 from '../assets/testi3.jpg';

const Testimonials = () => {
  const testimonialsList = [
    {
      name: "Laura Sánchez",
      comment: "Gracias a TravelNow pude conocer Europa con mi familia. ¡Servicio excelente!",
      photo: testi1
    },
    {
      name: "Carlos Muñoz",
      comment: "Los paquetes turísticos fueron muy completos y a un precio increíble.",
      photo: testi2
    },
    {
      name: "María Fernanda",
      comment: "La atención personalizada y las recomendaciones de destinos fueron lo mejor.",
      photo: testi3
    },
  ];

  return (
    <motion.section
      id="testimonials"
      className="bg-gray-100 py-20"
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
          transition={{ duration: 0.6 }}
          className="text-3xl font-bold mb-8"
        >
          Testimonios
        </motion.h3>
        <div className="flex flex-wrap justify-center gap-8">
          {testimonialsList.map((testimonial, index) => (
            <motion.div
              key={index}
              className="bg-white shadow-lg rounded-lg p-6 max-w-sm"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              whileHover={{ scale: 1.05 }}  // Efecto zoom al hover
              whileTap={{ scale: 0.95 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
            >
              <div className="flex justify-center mb-4">
                <img
                  src={testimonial.photo}
                  alt={testimonial.name}
                  className="w-16 h-16 rounded-full object-cover"
                />
              </div>
              <p className="italic mb-2">"{testimonial.comment}"</p>
              <h5 className="font-bold">{testimonial.name}</h5>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
};

export default Testimonials;
