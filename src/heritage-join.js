import React, { useState } from "react";
import bogolan from "./assets/img/bogolan.png";
import baobab from "./assets/img/baobab.png";
import userIcon from "./assets/img/user.png";

const HeritageJoin = () => {
  const [focusedInput, setFocusedInput] = useState(null);
  const [formData, setFormData] = useState({
    prenom: "",
    nom: "",
    email: "",
    telephone: "",
    profession: "",
    secteur: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div
      id="join"
      className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-orange-50 via-white to-amber-50 px-4 py-16 relative overflow-hidden"
    >
      {/* Éléments décoratifs animés en arrière-plan */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-orange-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-amber-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse" style={{animationDelay: '2s'}}></div>
        <div className="absolute top-1/2 left-1/2 w-80 h-80 bg-red-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" style={{animationDelay: '4s'}}></div>
      </div>

      {/* Titre avec animation */}
      <div className="relative z-10 mb-8 text-center">
        <div className="inline-block">
          <h2 className="text-transparent bg-clip-text bg-gradient-to-r from-orange-600 via-red-600 to-orange-500 text-3xl md:text-4xl font-serif font-bold mb-2 tracking-wide uppercase animate-fade-in">
            Rejoindre le mouvement
          </h2>
          <div className="h-1 w-full bg-gradient-to-r from-transparent via-orange-500 to-transparent rounded-full"></div>
        </div>
        <p className="text-gray-600 mt-3 text-base font-light italic">Ensemble, bâtissons l'avenir</p>
      </div>

      <div className="relative z-10 flex flex-col md:flex-row bg-white/80 backdrop-blur-xl shadow-2xl rounded-3xl overflow-hidden w-full max-w-5xl border border-orange-100">
        {/* Bloc gauche : Baobab + citation avec effets */}
        <div
          className="relative bg-cover bg-center p-8 flex flex-col items-center justify-center text-center h-[350px] md:h-auto md:w-1/2 overflow-hidden group"
          style={{ backgroundImage: `url(${bogolan})` }}
        >
          {/* Overlay gradient animé */}
          <div className="absolute inset-0 bg-gradient-to-br from-orange-600/20 via-transparent to-amber-600/20 group-hover:from-orange-600/30 group-hover:to-amber-600/30 transition-all duration-700"></div>
          
          {/* Particules décoratives */}
          <div className="absolute top-10 left-10 w-3 h-3 bg-orange-400 rounded-full opacity-60 animate-ping"></div>
          <div className="absolute bottom-20 right-16 w-2 h-2 bg-amber-500 rounded-full opacity-60 animate-ping" style={{animationDelay: '1s'}}></div>
          <div className="absolute top-1/3 right-10 w-2.5 h-2.5 bg-red-400 rounded-full opacity-60 animate-ping" style={{animationDelay: '2s'}}></div>

          <div className="relative z-10">
            <div className="relative mb-5 transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">
              <img src={baobab} alt="Baobab" className="w-20 md:w-28 drop-shadow-2xl" />
              <div className="absolute inset-0 bg-orange-400 blur-2xl opacity-30 animate-pulse"></div>
            </div>
            
            <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-5 shadow-xl transform group-hover:-translate-y-2 transition-all duration-500">
              <svg className="w-6 h-6 text-orange-500 mb-2 mx-auto" fill="currentColor" viewBox="0 0 24 24">
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
              </svg>
              <p className="italic font-bold text-gray-800 mb-2 text-sm md:text-base px-2 leading-relaxed">
                Une énergie authentique au service d'une initiative commune et fédératrice
              </p>
              <div className="h-px w-16 bg-gradient-to-r from-transparent via-orange-500 to-transparent mx-auto mb-2"></div>
              <p className="font-bold text-gray-900 text-sm md:text-base">
                Alioune Mbaye
              </p>
              <p className="font-light text-gray-600 text-xs">CEO Accel Tech</p>
            </div>
          </div>
        </div>

        {/* Bloc droit : Formulaire optimisé */}
        <div className="relative bg-gradient-to-br from-gray-50 to-gray-100 p-6 md:p-8 flex flex-col items-center w-full md:w-1/2">
          {/* Icône utilisateur avec effets */}
          <div className="relative mb-5 group">
            <div className="absolute inset-0 bg-gradient-to-r from-orange-500 to-red-500 rounded-full blur-xl opacity-40 group-hover:opacity-60 transition-opacity duration-300"></div>
            <div className="relative bg-gradient-to-br from-orange-500 to-red-600 p-3 rounded-full shadow-xl transform group-hover:scale-110 group-hover:rotate-12 transition-all duration-300">
              <img src={userIcon} alt="User" className="w-7 h-7 brightness-0 invert" />
            </div>
          </div>

          <form className="w-full max-w-md space-y-3">
            {/* Ligne avec prénom et nom */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {[
                { name: "prenom", placeholder: "Prénom", type: "text" },
                { name: "nom", placeholder: "Nom", type: "text" }
              ].map((field, index) => (
                <div key={field.name} className="relative group">
                  <input
                    type={field.type}
                    name={field.name}
                    placeholder={field.placeholder}
                    value={formData[field.name]}
                    onChange={handleChange}
                    onFocus={() => setFocusedInput(field.name)}
                    onBlur={() => setFocusedInput(null)}
                    className="w-full border-2 border-gray-200 rounded-lg p-3 focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100 transition-all duration-300 bg-white/80 backdrop-blur-sm hover:border-orange-300 placeholder-gray-400 text-gray-800 text-sm"
                  />
                  {focusedInput === field.name && (
                    <div className="absolute inset-0 -z-10 bg-gradient-to-r from-orange-500 to-red-500 rounded-lg blur-md opacity-40 animate-pulse"></div>
                  )}
                </div>
              ))}
            </div>

            {/* Champs individuels */}
            {[
              { name: "email", placeholder: "Email", type: "email" },
              { name: "telephone", placeholder: "Téléphone", type: "tel" },
              { name: "profession", placeholder: "Profession", type: "text" },
              { name: "secteur", placeholder: "Secteur d'activité", type: "text" }
            ].map((field, index) => (
              <div key={field.name} className="relative group">
                <input
                  type={field.type}
                  name={field.name}
                  placeholder={field.placeholder}
                  value={formData[field.name]}
                  onChange={handleChange}
                  onFocus={() => setFocusedInput(field.name)}
                  onBlur={() => setFocusedInput(null)}
                  className="w-full border-2 border-gray-200 rounded-lg p-3 focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100 transition-all duration-300 bg-white/80 backdrop-blur-sm hover:border-orange-300 placeholder-gray-400 text-gray-800 text-sm"
                />
                {focusedInput === field.name && (
                  <div className="absolute inset-0 -z-10 bg-gradient-to-r from-orange-500 to-red-500 rounded-lg blur-md opacity-40 animate-pulse"></div>
                )}
              </div>
            ))}

            <button
              type="submit"
              className="relative w-full bg-gradient-to-r from-orange-600 via-red-600 to-orange-500 text-white font-bold py-3 rounded-lg overflow-hidden group shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 hover:scale-[1.02] mt-4"
            >
              <span className="relative z-10 flex items-center justify-center gap-2 text-base tracking-wide">
                Valider
                <svg className="w-4 h-4 transform group-hover:translate-x-2 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-orange-500 to-red-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
              <div className="absolute inset-0 bg-white/20 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
            </button>
          </form>

          {/* Badge de confiance */}
          <div className="mt-5 flex items-center gap-2 text-gray-600 text-xs">
            <svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span>Vos données sont sécurisées</span>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in {
          animation: fade-in 1s ease-out;
        }
      `}</style>
    </div>
  );
};

export default HeritageJoin;