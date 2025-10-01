import React from "react";
import iconBase from "./assets/img/best-price-1.png";
import iconDemand from "./assets/img/best-price-2.png";

export const OmniPricing = () => {
  return (
    <section className="bg-white py-20 px-6 h-screen">
      {/* Titre principal */}
      <h2 className="text-5xl md:text-5xl font-bold text-center text-blue-600 mb-12">
        Notre offre de service managé 24/7
      </h2>

      <div className="mt-40 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-20">
        {/* Bloc gauche - texte */}
        <div className="md:col-span-1">
          <h3 className="text-3xl font-extrabold mb-4">PRICING</h3><br />
          <h4 className="font-semibold mb-2">Pricing table template</h4><br />
          <p className="text-gray-600 text-justify">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
            ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut
            aliquip ex ea commodo consequat.
          </p>
        </div>

        {/* Bloc centre - Base */}
        <div className="bg-gray-100 rounded-lg p-6 shadow-md flex flex-col items-center h-[500px]">
            <h4 className="text-xl font-bold mb-6">Base</h4><br />
          <div className="bg-orange-100 w-full flex justify-center py-4 rounded-t-lg -mt-6 mb-6"> 
          <img src={iconBase} alt="Base Icon" className="w-12 h-12 " />
          </div> 
          
          <p className="text-center mb-4">
            <span className="font-bold">3 000 000 FCFA</span>{" "}
            <span className="text-sm text-gray-700">
              (déploiement + intégration + formation)
            </span>
          </p>
          <p className="text-center text-gray-700 mb-8">
            <span className="font-bold">2 000 FCFA</span> / utilisateur / mois
            <br />
            <span className="text-sm">(service managé, SLA 3 ans)</span>
          </p>
          <button className="bg-orange-100 hover:bg-orange-200 text-black font-bold px-6 py-2 rounded">
            Acheter
          </button>
        </div>

        {/* Bloc droite - On Demand */}
        <div className="bg-gray-100 rounded-lg p-6 shadow-md flex flex-col items-center">
            <h4 className="text-xl font-bold mb-6">On Demand</h4><br />
          <div className="bg-orange-500 w-full flex justify-center py-4 rounded-t-lg -mt-6 mb-6">
            <img src={iconDemand} alt="On Demand Icon" className="w-12 h-12" />
          </div>
          
          <p className="text-center mb-4">
            Au-delà des <span className="font-bold">50 utilisateurs</span>
          </p><br></br>
          <p className="text-center text-gray-700 mb-8 font-bold">Sur devis</p><br />
          <button className="bg-orange-500 hover:bg-orange-600 text-white font-bold px-6 py-2 rounded">
            Acheter
          </button>
        </div>
      </div>
    </section>
  );
};

export default OmniPricing;