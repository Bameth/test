import React from "react";
import { FaCheckCircle } from "react-icons/fa"; // Ajout de l'icône check
import cercleBg from "./assets/img/objectif2.png"; // adapte le chemin selon ton projet

export default function Engagement() {
  return (
    <div className="flex flex-col md:flex-row h-[600px]">
      {/* Section gauche (Texte) */}
      <div className="w-full md:w-2/3 flex flex-col justify-center px-6 md:px-16 opacity-95">
        {/* Titre principal */}
        <h1 className="mt-1 ml-60 text-5xl md:text-5xl font-bold text-blue-600 mb-8 md:mb-12">
          Nos engagements
        </h1>

        {/* Liste des engagements */}
        <div className="space-y-8 md:space-y-10">
          {/* Élément 1 */}
          <div className="flex items-start gap-4 md:gap-6">
            <FaCheckCircle className="text-orange-500 w-14 h-14 flex-shrink-0" />
            <p className="text-base md:text-3xl font-semibold text-black">
              Souveraineté & Sécurité : vos données restent sous votre contrôle
            </p>
          </div>

          {/* Élément 2 */}
          <div className="flex items-start gap-4 md:gap-6">
            <FaCheckCircle className="text-orange-500 w-14 h-14 flex-shrink-0" />
            <p className="text-base md:text-3xl font-semibold text-black">
              Disponibilité assurée : service managé avec SLA garantis
            </p>
          </div>

          {/* Élément 3 */}
          <div className="flex items-start gap-4 md:gap-6">
            <FaCheckCircle className="text-orange-500 w-14 h-14 flex-shrink-0" />
            <p className="text-base md:text-3xl font-semibold text-black">
              Accompagnement dédié : du démarrage du projet de migration jusqu’à l’exploitation quotidienne
            </p>
          </div>
        </div>
      </div>

      {/* Section droite (Image réduite) */}
      <div className="w-full md:w-1/3 flex justify-center items-center p-4">
        <img src={cercleBg} alt="Objectif" className="max-w-[450px] h-auto" />
      </div>
    </div>
  );
}
