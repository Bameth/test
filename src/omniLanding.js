// import React from "react";
import Header from "./Header";
import Footer from "./footer";
import Omni365Detail from "./omni-detail";
// import ReponseDefis from "./omni-defis";
// import Engagement from "./omni-engagement";
import OmniPricing from "./omni-pricing";
import "./omni-steps.js";
 //  Ajoute tes vraies images ici
import mobileImage from "./assets/img/omni-mobile3.png"; // Remplace par le vrai chemin
import bgImage from "./assets/img/omni-header2.png" ;   // Remplace par le vrai chemin
import Steps from "./omni-steps.js";
import OmniSolution from "./omni-solution.js";

function OmniLanding() {
  return (
    <div className="w-full min-h-screen overflow-hidden">
      {/* MOBILE & TABLETTE: image PNG en haut + header */}
      <div className="block lg:hidden relative w-full">
        <div
          className="w-full h-[100vh] bg-cover bg-center"
          style={{ backgroundImage: `url(${mobileImage})` }}
        >
          <div className="w-full max-w-full overflow-x-hidden">
            <Header />
          </div>
        </div>
      </div>

      {/* DESKTOP: lg et + */}
      <div className="hidden lg:block relative w-full">
        <div
          className="h-full w-full flex flex-col relative overflow-hidden bg-cover bg-center"
          style={{ backgroundImage: `url(${bgImage})` }}
        >
          <div className="relative z-10 w-full h-full flex flex-col min-h-screen max-w-full overflow-x-hidden">
            <Header />
          </div>
        </div>
      </div>

      {/* Contenu principal de la page OMNI */}
      {/* Ajoute ici le contenu principal si nécessaire */}
      <div>
      <Omni365Detail /><br />
      {/* <ReponseDefis /> */}
      {/* <Engagement /> */}
      <OmniSolution /><br />
      <OmniPricing /><br />
      <Steps />
      <Footer />
      </div>
    </div>
  );
}

export default OmniLanding;
