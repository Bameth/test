import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Header from "./Header";
import HeritagePage from "./heritage-why";
import bgImage from "./assets/img/bg-heritage-grise-six.png";
import mobileImage from "./assets/img/mobile-header7.png";
import CloudSection from "./heritage-CloudSection";
// import ServicesSection from "./heritage-ServicesSection";
import Footer from "./footer";
import Partenaires from "./heritage-partener";
import Actualites from "./heritage-actualite";
import OmniLanding from "./omniLanding"; // Assure-toi que ce fichier existe
import HeritageEcosysteme from "./heritage-ecosysteme"; // Nouveau composant
import HeritageJoin from "./heritage-join"; // Nouveau composant
// import HeritagePlus from "./heritage-plus"; // Nouveau composant

// Page d’accueil
function HomePage() {
  const [showHeritage, setShowHeritage] = useState(false);

  return (
    <div className="w-full min-h-screen overflow-hidden">
      {/* MOBILE & TABLETTE: image PNG en haut + header */}
      <div className="block lg:hidden relative w-full">
        <div
          className="w-full h-[100vh] bg-cover bg-center"
          style={{ backgroundImage: `url(${mobileImage})` }}
        >
          <div className="w-full max-w-full overflow-x-hidden">
            <Header onShowHeritage={() => setShowHeritage(true)} />
          </div>
        </div>
      </div>

      {/* DESKTOP: lg et + */}
      <div className="hidden lg:block relative w-full">
        <div
          className="h-[750px] w-full flex flex-col relative overflow-hidden bg-cover bg-center"
          style={{ backgroundImage: `url(${bgImage})` }}
        >
          <div className="relative z-10 w-full h-full flex flex-col min-h-screen max-w-full overflow-x-hidden">
            <Header onShowHeritage={() => setShowHeritage(true)} />
          </div>
        </div>
      </div>

      {/* SECTIONS COMMUNES */}
      <div>
        <CloudSection />
        <HeritageEcosysteme />
        <HeritageJoin />
        <Actualites />
        <Partenaires />
        <Footer />
      </div>

      {/* POPUP HERITAGE */}
      {showHeritage && <HeritagePage onClose={() => setShowHeritage(false)} />}
    </div>
  );
}

// App avec routing
function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/omniLanding" element={<OmniLanding />} />
        {/* <Route path="/heritage-plus" element={<HeritagePlus />} /> */}
        {/* Tu peux ajouter d'autres routes ici si nécessaire */}
      </Routes>
    </Router>
  );
}

export default App;
