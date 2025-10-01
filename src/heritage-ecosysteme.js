import React, { useState } from "react";
import { FaHospital, FaSeedling, FaMoneyBillWave, FaBook, FaPlane, FaBolt, FaCar, FaLaptop, FaIndustry, FaGlobe } from 'react-icons/fa';

const HeritageEcosysteme = () => {
  const [isOpen, setIsOpen] = useState(false);

  const mainSectors = [
    {
      icon: <FaHospital />,
      title: "Santé",
      text: "Favoriser l'accès aux soins de qualité grâce à des infrastructures modernes, des services de proximité et des programmes de sensibilisation adaptés aux besoins des populations.",
      color: "from-red-500 to-pink-500"
    },
    {
      icon: <FaSeedling />,
      title: "Agrobusiness",
      text: "Développer une agriculture innovante et durable, en soutenant les producteurs locaux, la transformation alimentaire et la sécurité alimentaire à grande échelle.",
      color: "from-green-500 to-emerald-500"
    },
    {
      icon: <FaMoneyBillWave />,
      title: "Finance",
      text: "Promouvoir l'inclusion financière par des solutions accessibles, le financement des PME et l'accompagnement des entrepreneurs dans la gestion de leurs projets.",
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: <FaBook />,
      title: "Éducation",
      text: "Offrir une éducation inclusive et innovante, axée sur les compétences du futur, la formation continue et le développement des talents locaux.",
      color: "from-purple-500 to-violet-500"
    }
  ];

  const allSectors = [
    {
      icon: <FaPlane />,
      title: "Tourisme",
      text: "Valoriser le patrimoine culturel et naturel pour un tourisme durable et inclusif.",
      color: "from-amber-500 to-orange-500"
    },
    {
      icon: <FaBolt />,
      title: "Énergie",
      text: "Développer les énergies renouvelables et renforcer l'accès à une énergie propre et fiable.",
      color: "from-yellow-500 to-amber-500"
    },
    {
      icon: <FaCar />,
      title: "Transport",
      text: "Améliorer la mobilité et les infrastructures de transport pour connecter les communautés et stimuler l'économie.",
      color: "from-indigo-500 to-blue-500"
    },
    {
      icon: <FaLaptop />,
      title: "Numérique",
      text: "Accélérer la transformation digitale par des solutions innovantes et accessibles à tous.",
      color: "from-cyan-500 to-teal-500"
    },
    {
      icon: <FaIndustry />,
      title: "Industrie",
      text: "Encourager l'industrialisation durable et la production locale pour renforcer l'économie.",
      color: "from-gray-600 to-gray-700"
    },
    {
      icon: <FaGlobe />,
      title: "Environnement",
      text: "Soutenir la transition écologique grâce à des initiatives durables et des solutions vertes.",
      color: "from-green-600 to-emerald-600"
    }
  ];

  return (
    <section className="relative py-20 min-h-screen bg-gradient-to-b from-white via-orange-50/30 to-white overflow-hidden" id="ecosysteme">
      {/* Éléments décoratifs en arrière-plan */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-0 w-96 h-96 bg-orange-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-red-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      {/* Bloc décoratif moderne haut gauche */}
      <div className="hidden lg:block absolute top-10 left-10 w-[450px] h-[200px] bg-gradient-to-br from-gray-100 to-gray-200 rounded-3xl shadow-xl -z-10 opacity-60"></div>

      {/* Bloc décoratif moderne bas droite */}
      <div className="hidden lg:block absolute bottom-10 right-10 w-[450px] h-[200px] bg-gradient-to-br from-orange-500 to-red-500 rounded-3xl shadow-2xl -z-10 opacity-80"></div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6">
        {/* En-tête section */}
        <div className="text-center mb-12">
          <div className="inline-block">
            <h2 className="text-transparent bg-clip-text bg-gradient-to-r from-orange-600 via-red-600 to-orange-500 font-bold text-3xl sm:text-5xl font-serif tracking-wide">
              ÉCOSYSTÈME
            </h2>
            <div className="h-1 w-full bg-gradient-to-r from-transparent via-orange-500 to-transparent rounded-full mt-2"></div>
          </div>
          <p className="text-gray-600 mt-4 text-base sm:text-lg max-w-2xl mx-auto font-light">
            Un réseau intégré de solutions durables au service de l'innovation
          </p>
        </div>

        {/* Grille des secteurs principaux */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {mainSectors.map((sector, index) => (
            <div
              key={index}
              className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 p-6 border border-gray-100 hover:border-orange-200 transform hover:-translate-y-2"
            >
              <div className="flex items-start gap-4">
                <div className={`w-14 h-14 flex items-center justify-center rounded-xl bg-gradient-to-br ${sector.color} shadow-lg transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-300`}>
                  <span className="text-2xl text-white">{sector.icon}</span>
                </div>
                <div className="flex-1 text-left">
                  <h3 className="font-bold text-xl text-gray-900 mb-2 group-hover:text-orange-600 transition-colors duration-300">
                    {sector.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {sector.text}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bouton Voir plus */}
        <div className="mt-10 flex justify-center">
          <button
            onClick={() => setIsOpen(true)}
            className="group relative px-8 py-3 bg-gradient-to-r from-orange-600 to-red-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 hover:scale-105 overflow-hidden"
          >
            <span className="relative z-10 flex items-center gap-2">
              Découvrir tous les secteurs
              <svg className="w-5 h-5 transform group-hover:translate-x-2 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-orange-500 to-red-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
          </button>
        </div>
      </div>

      {/* Modal plein écran */}
      {isOpen && (
        <div className="fixed inset-0 bg-white z-50 overflow-y-auto">
          {/* Header avec fermeture */}
          <div className="sticky top-0 bg-white/95 backdrop-blur-lg shadow-md z-20">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-red-600 rounded-lg flex items-center justify-center">
                  <span className="text-white text-xl">🌐</span>
                </div>
                <h3 className="text-xl font-bold text-gray-900">Écosystème Complet</h3>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-100 hover:bg-red-500 hover:text-white transition-all duration-300 text-gray-600 text-xl font-bold group"
              >
                <span className="transform group-hover:rotate-90 transition-transform duration-300">✕</span>
              </button>
            </div>
          </div>

          {/* Contenu du modal */}
          <div className="relative py-12 bg-gradient-to-b from-orange-50/30 via-white to-orange-50/30">
            {/* Éléments décoratifs */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <div className="absolute top-20 left-10 w-72 h-72 bg-orange-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
              <div className="absolute bottom-20 right-10 w-72 h-72 bg-red-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" style={{ animationDelay: '3s' }}></div>
            </div>

            <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6">
              <div className="text-center mb-10">
                <h2 className="text-transparent bg-clip-text bg-gradient-to-r from-orange-600 via-red-600 to-orange-500 font-bold text-3xl sm:text-4xl font-serif">
                  SECTEURS ADDITIONNELS
                </h2>
                <p className="text-gray-600 mt-3 text-base sm:text-lg">
                  Découvrez l'ensemble des domaines qui enrichissent notre écosystème
                </p>
              </div>

              {/* Grille de tous les secteurs */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {allSectors.map((sector, index) => (
                  <div
                    key={index}
                    className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 p-6 border border-gray-100 hover:border-orange-200 transform hover:-translate-y-2"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <div className="flex flex-col items-center text-center">
                      <div className={`w-16 h-16 flex items-center justify-center rounded-2xl bg-gradient-to-br ${sector.color} shadow-lg mb-4 transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-300`}>
                        <span className="text-3xl">{sector.icon}</span>
                      </div>
                      <h3 className="font-bold text-xl text-gray-900 mb-3 group-hover:text-orange-600 transition-colors duration-300">
                        {sector.title}
                      </h3>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        {sector.text}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Bouton retour */}
              <div className="mt-12 flex justify-center">
                <button
                  onClick={() => setIsOpen(false)}
                  className="group px-8 py-3 bg-gradient-to-r from-gray-600 to-gray-700 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
                >
                  <span className="flex items-center gap-2">
                    <svg className="w-5 h-5 transform group-hover:-translate-x-2 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                    </svg>
                    Retour
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default HeritageEcosysteme;