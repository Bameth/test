// import react from "react";
// import { FaCheckCircle } from "react-icons/fa"; // icône check
import TopLeftImage from "./assets/img/top-left.png";   
import BottomRightImage from "./assets/img/bottom-right.png"; 

const OmniSolution = () => {
  return (
    <section className="bg-white py-12 px-6 w-full">
      {/* Titre */}
      <h2 className="text-5xl md:text-5xl font-bold text-center text-blue-600 mb-12">
        La solution Omni 365  : tout ce dont vous avez besoin.
      </h2>

      {/* Grille principale */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
        
        {/* Bloc gauche haut avec image */}
        <div className="h-100 md:h-100">
          <img
            src={TopLeftImage}
            alt="Illustration solution"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Bloc droit haut */}
        <div className="bg-orange-50 flex flex-col justify-center p-8 space-y-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-blue-600 mb-12">
        Notre réponse à vos défis
      </h2>
          <div className="flex items-center justify-center space-x-3 text-red-600 font-medium">
            {/* <FaCheckCircle className="text-green-600" /> */}
            <span>Une solution souveraine et tout en un qui vous redonne votre indépendance</span>
          </div>
          <div className="flex items-center justify-center space-x-3 text-red-600 font-medium">
            {/* <FaCheckCircle className="text-green-600" /> */}
            <span>Un investissement maitrisé, ajusté à vos besoins et sans licences coûteuses</span>
          </div>
          <div className="flex items-center justify-center space-x-3 text-red-600 font-medium">
            {/* <FaCheckCircle className="text-green-600" /> */}
            <span>Un Service managé clé en main 24/7 pour vous accompagner de bout en bout</span>
          </div>
        </div>

        {/* Bloc gauche bas */}
        <div className="bg-gray-100 flex flex-col justify-center p-8 text-center">
          <h3 className="text-3xl md:text-4xl font-bold text-center text-blue-600 mb-12">Nos engagements</h3>
          <ul className="space-y-4">
            <li className="flex items-center justify-center space-x-3 text-red-600 font-medium">
              {/* <FaCheckCircle className="text-green-600" /> */}
              <span>
                Disponibilité assurée : service managé avec SLA garantis
              </span>
            </li>
            <li className="flex items-center justify-center space-x-3 text-red-600 font-medium">
              {/* <FaCheckCircle className="text-green-600" /> */}
              <span>
                Souveraineté & Sécurité : vos données restent sous votre contrôle
              </span>
            </li>
            <li className="flex items-center justify-center space-x-3 text-red-600 font-medium">
              {/* <FaCheckCircle className="text-green-600" /> */}
              <span>
                Accompagnement dédié : du démarrage du projet de migration jusqu'à l’exploitation quotidienne
              </span>
            </li>
          </ul>
        </div>

        {/* Bloc droit bas avec image */}
        <div className="h-90 md:h-90">
          <img
            src={BottomRightImage}
            alt="Illustration engagements"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </section>
  );
};

export default OmniSolution;
