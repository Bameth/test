import React from "react";
import cercleBg from "./assets/img/double-arc3.png"; // adapte le chemin selon ton projet

export default function ReponseDefis() {
  return (
    <div className="flex  flex-col md:flex-row h-[700px]">
      {/* Section gauche avec image en background uniquement sur desktop */}
      <div
        className="
          w-full md:w-1/3 
          flex items-center justify-center text-center text-white
          bg-no-repeat bg-cover
          hidden md:flex
        "
        style={{ backgroundImage: `url(${cercleBg})` }}
      >
        <div className="-ml-60">
          <h2 className="text-5xl font-bold text-blue-600">Omni 365</h2>
          <p className="mt-2 font-bold text-lg">Votre solution de collaboration</p>
          <p className="text-lg font-bold">enfin souveraine</p>
        </div>
      </div>

      {/* Section droite */}
      <div className="-mt-60 w-full md:w-2/3 flex flex-col justify-center px-6 md:px-16 opacity-95">
        {/* Titre principal */}
        <h1 className="ml-40 md:text-5xl font-bold text-blue-600 mb-8 md:mb-12">
          Notre réponse à vos défis
        </h1><br></br><br></br>

        {/* Liste des éléments */}
        <div className="space-y-8 md:space-y-10">
          {/* Élément 1 */}
          <div className="flex items-center gap-4 md:gap-6">
            <div className="relative flex items-center justify-center w-12 h-12 md:w-14 md:h-14">
              <div className="absolute w-20 h-20 md:w-22 md:h-22 rounded-full border-4 border-[#fa5c1c]"></div>
              <div className="w-9 h-9 md:w-14 md:h-14 text-3xl rounded-full bg-[#fa5c1c] text-white flex items-center justify-center font-bold">
                1
              </div>
            </div>
            <p className="text-base md:text-3xl font-semibold text-black">
              Une solution souveraine et tout en un qui vous redonne votre indépendance
            </p>
          </div><br></br><br></br><br></br>


          {/* Élément 2 */}
          <div className="flex items-center gap-4 md:gap-6">
            <div className="relative flex items-center justify-center w-12 h-12 md:w-14 md:h-14">
              <div className="absolute w-20 h-20 md:w-22 md:h-22 rounded-full border-4 border-[#fa5c1c]"></div>
              <div className="w-9 h-9 md:w-14 md:h-14 text-3xl rounded-full bg-[#fa5c1c] text-white flex items-center justify-center font-bold">
                2
              </div>
            </div>
            <p className="text-base md:text-3xl font-semibold text-black">
              Un investissement maitrisé, ajusté à vos besoins et sans licences coûteuses
            </p>
          </div><br></br><br></br>

          {/* Élément 3 */}
          <div className="flex items-center gap-4 md:gap-6">
            <div className="relative flex items-center justify-center w-12 h-12 md:w-14 md:h-14">
              <div className="absolute w-20 h-20 md:w-22 md:h-22 rounded-full border-4 border-[#fa5c1c]"></div>
              <div className="w-9 h-9 md:w-14 md:h-14 text-3xl rounded-full bg-[#fa5c1c] text-white flex items-center justify-center font-bold">
                3
              </div>
            </div>
            <p className="text-base md:text-3xl font-semibold text-black">
              Un Service managé clé en main 24/7 pour vous accompagner de bout en bout
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
