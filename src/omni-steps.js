import React from "react";
import iconEval from "./assets/img/data1.png";
import iconDevis from "./assets/img/quote1.png";
import iconSupport from "./assets/img/deployment1.png";

const Steps = () => {
  const steps = [
    {
      id: "01.",
      title: "EVALUATION EXPRES",
      text: "vos besoins et utilisateurs analysés.",
      icon: iconEval,
    },
    {
      id: "02.",
      title: "DEVIS ET PLANING",
      text: "clair, simple, sans surprise",
      icon: iconDevis,
    },
    {
      id: "03R.",
      title: "DEPLOIEMENT ET SUPPORT",
      text: "installation, intégration et service managé",
      icon: iconSupport,
    },
  ];

  return (
    <section className="h-screen w-full bg-white py-12">
      {/* Header section */}
      <div className="bg-[#F04E23] py-6 text-center">
        <h2 className="text-5xl font-bold text-blue-600">
          Démarrons ensemble
        </h2>
      </div><br></br>

      <div className="max-w-5xl mx-auto text-center px-4 mt-6">
        <p className="text-gray-800 font-medium">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
          eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad
          minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip
          ex ea commodo consequat.
        </p>
      </div><br></br>

      {/* Steps */}
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-center gap-6 mt-10 px-6">
        {steps.map((step, index) => (
          <div
            key={index}
            className={`flex flex-col justify-between bg-[#FAEBDD] rounded-lg shadow-md p-6 text-center transition-all duration-300
              ${index === 0 ? "md:h-[450px]" : ""} 
              ${index === 1 ? "md:h-[450px]" : ""} 
              ${index === 2 ? "md:h-[450px]" : ""}
              w-full md:w-1/3`}
          >
            <div>
              <h3 className="text-lg font-bold text-black">
                {step.id}
                <br />
                <span className="text-xl">{step.title}</span>
              </h3>
              <p className="mt-4 text-gray-800">{step.text}</p>
            </div>
            <div className="bg-[#F04E23] rounded-md mt-6 flex justify-center items-center h-20">
              <img src={step.icon} alt={step.title} className="h-14 w-14" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Steps;
