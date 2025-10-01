import React, { useState } from "react";
import { motion } from "framer-motion";

import dataIcon from "./assets/img/data.png";
import moeIcon from "./assets/img/moe.png";
import diagnosticIcon from "./assets/img/diagnostic.png";
import infraIcon from "./assets/img/infra.png";
import illustration from "./assets/img/illustration_3.png";

const services = [
  {
    label: "EXPERTISE DATA & IA",
    icon: dataIcon,
    description: "Analyse de données, BI et gestion avancée de l'information.",
    width: "w-[200px] md:w-[300px] lg:w-[360px]",
  },
  {
    label: "MAITRISE D'ŒUVRE IT",
    icon: moeIcon,
    description: "Maîtrise d’œuvre pour projets IT, pilotage et coordination.",
    width: "w-[230px] md:w-[350px] lg:w-[420px]",
  },
  {
    label: "DIAGNOSTIC IT",
    icon: diagnosticIcon,
    description: "Évaluation complète de votre système d'information.",
    width: "w-[270px] md:w-[400px] lg:w-[480px]",
  },
  {
    label: "INFRASTRUCTURE CRITIQUE",
    icon: infraIcon,
    description: "Sécurité, performance et disponibilité maximale des systèmes.",
    width: "w-[320px] md:w-[470px] lg:w-[560px]",
  },
];

export default function CustomServiceList() {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  return (
    <section className="bg-white min-h-screen flex flex-col items-center justify-center">
      {/* Titre principal */}
      <div id="activites" className="text-center mb-12">
        <h2 className="text-[#fa5c1c] text-6xl md:text-6xl font-semibold uppercase tracking-wide">
          TRANSFORMEZ VOS IDÉES
        </h2>
        <p className="text-black text-lg md:text-xl mt-2 font-serif">
          Grâce à notre accompagnement sur mesure
        </p>
      </div>

      {/* Contenu principal */}
      <div className="flex flex-col lg:flex-row items-center justify-center gap-12">
        {/* Bloc Gauche - Liste des services */}
        <div className="flex flex-col gap-4">
          {services.map((service, index) => (
            <motion.div
              key={index}
              className="flex items-stretch"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ amount: 0.3 }} // animation rejouée à chaque scroll
              transition={{ duration: 0.6, delay: index * 0.2 }}
            >
              {/* Icône orange */}
              <div
                className="bg-[#fa5c1c] w-20 h-20 md:w-24 md:h-24 flex items-center justify-center cursor-pointer"
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                <img
                  src={service.icon}
                  alt={service.label}
                  className="w-8 h-8 md:w-10 md:h-10 object-contain"
                />
              </div>

              {/* Bloc gris avec contenu dynamique + changement de couleur */}
              <div
                className={`h-20 md:h-24 flex items-center px-6 rounded-r-full transition-all duration-300 ease-in-out
                  ${service.width}
                  ${
                    hoveredIndex === index
                      ? "bg-[#f6ecd9]" // couleur alternative au survol
                      : "bg-[#efefef]"
                  }
                `}
              >
                <p className="text-black text-5x1 md:text-base font-serif  font-bold tracking-wide transition-all duration-300">
                  {hoveredIndex === index ? service.description : service.label}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Illustration (à droite sur desktop) */}
        <motion.div
          className="flex-1 flex justify-end w-full"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ amount: 0.4 }} // animation rejouée à chaque scroll
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <img
            src={illustration}
            alt="Illustration"
            className="w-[1200px] md:w-[1200px] lg:w-[700px] h-auto"
          />
        </motion.div>
      </div>
    </section>
  );
}
