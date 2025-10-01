import React from 'react';

// Imports des logos partenaires
import tresorImg from './assets/img/tresor.png';
import impotsImg from './assets/img/impots.png';
import douanesImg from './assets/img/douanes.png';
import senelecImg from './assets/img/senelec.png';

const partenaires = [
  { name: 'Trésor Public', logo: tresorImg },
  { name: 'Direction Générale des Impôts', logo: impotsImg },
  { name: 'Douanes Sénégalaises', logo: douanesImg },
  { name: 'Senelec', logo: senelecImg },
];

const Partenaires = () => {
  return (
    <section className="text-center py-12 px-4 bg-white overflow-hidden">
      {/* Titre */}
      <h2 id= "partner"className="text-2xl md:text-3xl font-serif mb-2">
        Ils ont rejoint <span className="text-[#fa5c1c] font-bold text-4xl">HERITAGE</span>
      </h2>

      {/* Description */}
      <p className="text-lg text-black mb-8">
        Des partenaires qui nous font confiance pour leurs solutions cloud.
      </p>

      {/* Défilement horizontal des logos */}
      <div className="relative w-full overflow-hidden">
        <div className="flex animate-scroll space-x-32 items-center w-max">
          {[...partenaires, ...partenaires].map((p, idx) => (
            <img
              key={idx}
              src={p.logo}
              alt={p.name}
              className="h-24 object-contain"
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Partenaires;
