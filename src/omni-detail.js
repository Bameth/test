import React from "react";
import phoneImage from "./assets/img/phone.png";

const features = [
  {
    title: "Stockage & partage",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam laoreet risus fringilla, egestas elit a, consequat augue. Phasellus sollicitudin felis mi, quis egestas ex ornare sed.",
  },
  {
    title: "Organisation & Productivité",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam laoreet risus fringilla, egestas elit a, consequat augue. Phasellus sollicitudin felis mi, quis egestas ex ornare sed.",
  },
  {
    title: "Communication & Collaboration",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam laoreet risus fringilla, egestas elit a, consequat augue. Phasellus sollicitudin felis mi, quis egestas ex ornare sed.",
  },
  {
    title: "Administration & Sécurité",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam laoreet risus fringilla, egestas elit a, consequat augue. Phasellus sollicitudin felis mi, quis egestas ex ornare sed.",
  },
];

const Omni365Detail = () => {
  return (
    <section className="bg-white py-12 px-4 md:px-12 lg:px-24 min-h-screen flex items-center">
      {/* Conteneur flex (colonne en mobile, ligne en desktop) */}
      <div className="flex flex-col lg:flex-row items-center justify-between gap-12 w-full">
        {/* Titre + description + features */}
        <div className="flex-1 max-w-4xl">
          <h2 className="text-2xl md:text-6xl font-bold text-blue-700 mb-4">
            Omni 365 en détail
          </h2>
          <p className="text-black font-semibold">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam
            laoreet risus fringilla, egestas elit a, consequat augue. Phasellus
            sollicitudin felis mi, quis egestas ex ornare sed.
          </p>

          {/* Features */}
          <div className="mt-16">
            <div className="bg-[#f6ecd9] rounded-xl pt-20 pb-8 px-4 relative w-full">
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {features.map((feature, idx) => (
                  <div key={idx} className="relative">
                    <div className="bg-[#fa5c1c] text-white font-bold px-4 py-3 rounded shadow-md text-center absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[180px]">
                      {feature.title}
                    </div>
                    <p className="text-sm text-gray-700 mt-20">
                      {feature.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bloc image téléphone */}
        <div className="flex-1 flex justify-center items-center relative w-full max-w-sm md:max-w-md lg:max-w-lg mt-12 lg:mt-0">
          <div className="absolute bg-[#fa5c1c] rounded-xl w-64 h-64 md:w-[450px] md:h-[450px] top-0 right-0 lg:right-6 z-0"></div>
          <img
            src={phoneImage}
            alt="Phone"
            className=" mt-12 relative z-10 h-[400px] md:h-[550px] lg:h-[650px] w-auto rounded-xl shadow-lg"
          />
        </div>
      </div>
    </section>
  );
};

export default Omni365Detail;
