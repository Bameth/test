import React from "react"; 
import { motion } from "framer-motion";
import { Link } from "react-router-dom"; 
import cloudImg from "./assets/img/cloud-illustration.png";

// ✅ Icônes react-icons
import { FaFileAlt, FaUsers, FaCloud } from "react-icons/fa";

// ✅ Liste des outils avec liens
const tools = [
  {
    title: "ECM",
    icon: <FaFileAlt className="text-[#fa5c1c] w-20 h-20" />,
    url: "./ecm",
    description:
      "La solution ECM permet la gestion intelligente de contenu et de documents, adaptée à votre environnement numérique.",
  },
  {
    title: "OMNI365",
    icon: <FaUsers className="text-[#fa5c1c] w-20 h-20" />,
    url: "./omniLanding",
    description:
      "OMNI365 unifie vos communications et outils collaboratifs dans un espace de travail moderne et sécurisé.",
  },
  {
    title: "CLOUD",
    icon: <FaCloud className="text-[#fa5c1c] w-20 h-20" />,
    url: "./cloud",
    description:
      "Profitez d'une infrastructure cloud hybride avec OpenShift, pour une flexibilité et une scalabilité optimales.",
  },
];

// Animation Framer Motion
const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut", delay },
  }),
};

export default function CloudSection() {
  return (
    <section
      className={`
        min-h-screen overflow-x-hidden overflow-y-hidden relative 
        bg-white 
        md:bg-[url('./assets/img/orange-wave.png')] 
        md:bg-no-repeat md:bg-top md:bg-cover
      `}
    >
      <div className="w-full mx-auto px-4 md:px-12 md:pt-28 pb-20 md:pb-48 relative">
        {/* Texte + Image */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-10">
          {/* Texte */}
          <motion.div
            className="order-1 md:order-none md:w-1/2 text-center md:text-left"
            initial="hidden"
            whileInView="visible"
            viewport={{ amount: 0.3 }}
            variants={fadeInUp}
            custom={0.2}
          >
            <h2 className="text-4xl md:text-7xl font-serif text-black leading-tight">
              NOTRE 
            </h2>
            <h2 className="text-4xl md:text-7xl font-serif leading-tight mt-4 md:mt-0">
              <span className="text-[#b89c76]">
                OFFRE <span className="text-[#fa5c1c]">HYBRIDE</span>
              </span>
            </h2>
            <p className="text-[#333333] text-base md:text-lg mt-6 max-w-md mx-auto md:mx-0">
              Des solutions sur mesure, pour répondre à vos besoins.
            </p>
          </motion.div>

          {/* Illustration */}
          <motion.div
            className="order-2 md:order-none md:w-1/2 flex justify-center md:justify-end pr-0 md:pr-32 pl-0 md:pl-32"
            initial="hidden"
            whileInView="visible"
            viewport={{ amount: 0.3 }}
            variants={fadeInUp}
            custom={0.4}
          >
            <img
              src={cloudImg}
              alt="Cloud"
              className="w-full max-w-xs md:max-w-[700px] h-auto"
            />
          </motion.div>
        </div>

        {/* NOS OUTILS */}
        <motion.div
          className="text-center mt-16 md:mt-28"
          initial="hidden"
          whileInView="visible"
          viewport={{ amount: 0.3 }}
          variants={fadeInUp}
          custom={0.6}
        >
          <h3
            id="outils"
            className="text-4xl md:text-4xl font-bold font-serif md:text-[#f6ecd9] mb-3"
          >
            SOLUTIONS
          </h3>
          <p className="text-white text-base md:text-lg">
            Accélérez votre transformation digitale grâce à des solutions adaptées aux nouveaux usages.
            <br />
            Nos outils vous accompagnent pour moderniser vos infrastructures, fluidifier vos processus, et garantir une collaboration optimale.
            <br />
            Le cloud hybride est au cœur d’un écosystème agile, sécurisé et évolutif.
          </p>

          <div className="w-[300px] h-10 md:h-24 bg-transparent justify-center mt-20 md:mt-40 text-[#f6ecd9] mx-auto"></div>
        </motion.div>
      </div>

      {/* OUTILS Cards */}
      <div className="-mt-10 md:-mt-64 relative px-4 md:px-12 pb-16 w-full">
        <div className="w-full max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-y-12 md:gap-10">
          {tools.map((tool, index) => (
            <Link to={tool.url} key={index}>
              <motion.div
                className="bg-[#f6ecd9] rounded-xl shadow-lg p-6 h-[400px] md:h-[500px] flex flex-col justify-between items-center text-center cursor-pointer"
                initial="hidden"
                whileInView="visible"
                viewport={{ amount: 0.3 }}
                variants={fadeInUp}
                custom={0.2 + index * 0.2}
                whileHover={{
                  scale: 1.07,
                  
                  boxShadow: "0px 10px 30px rgba(0,0,0,0.3)",
                }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: "spring", stiffness: 300, damping: 15 }}
              >
                <h4 className="text-2xl md:text-4xl font-serif font-bold text-black mb-4">
                  {tool.title}
                </h4>
                <p className="text-sm md:text-base text-black mb-4">
                  {tool.description}
                </p>
                <div className="w-32 md:w-40 h-[2px] bg-[#fa5c1c]"></div>
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  transition={{ type: "spring", stiffness: 250, damping: 12 }}
                >
                  {tool.icon}
                </motion.div>
              </motion.div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
