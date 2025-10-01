import React from "react";
import { motion } from "framer-motion";
import photoAlioune from "./assets/img/Aliou-mbaye.jpg"; // ajuster selon ton arborescence
import heritageImage from "./assets/img/heritage-final.png";

export default function HeritagePage({ onClose }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="fixed inset-0 bg-white overflow-y-auto z-50 p-6 md:p-0 font-serif"
    >
      <div className="max-w-5xl mx-auto">
        {/* Section photo stylisée + texte */}
        <div className="flex flex-col md:flex-row items-center md:items-start mb-12">
          {/* Bloc photo orange */}
          <div className="flex flex-col items-center">
            <div className="bg-[#f05a22] w-[280px]  h-[350px] md:w-[320px] pt-8 pb-14 rounded-b-[200px] flex items-center justify-center shadow-md flex-shrink-0">
              {/* Cercle image */}
              <div className="w-60 h-60 md:w-60 md:h-60 bg-gray-300 rounded-full border-[8px] border-white shadow-lg overflow-hidden mt-10">
                <img
                  src={photoAlioune}
                  alt="Alioune Mbaye"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Nom et titre en dessous du bloc orange */}
            <p className="mt-4 text-[#f05a22] text-lg md:text-xl font-serif font-medium text-center">
              M. Alioune Mbaye
            </p>
            <p className="text-black text-xl md:text-2xl font-serif font-medium text-center">
              CEO , ACCEL TECH
            </p>
          </div>

          {/* Texte à droite sur grand écran */}
          <div className="mt-8 md:mt-0 md:ml-12 text-justify text-sm md:text-base flex-1 relative">
            {/* Bouton fermeture croix en haut à droite */}
            <button
              onClick={onClose}
              className="absolute top-0 right-0 text-[#f05a22] text-3xl font-bold hover:text-[#d04a1b]"
              aria-label="Close"
            >
              ✕
            </button>

            <h1 className="text-xl md:text-2xl font-serif font-normal text-center mb-8">
              Welcome to Heritage.
            </h1>
            <p>
              The <strong>Heritage</strong> project is more than just a vision; it
              is a movement to transform Africa into a beacon of strength,
              resilience, and innovation, driven entirely by its own people. At{" "}
              <strong>Heritage</strong>, we dare to dream of an Africa that is
              self-sustaining, where technology is not merely a tool but a
              powerful enabler—bringing dreams to life,{" "}
              <strong>
                connecting communities, and breaking down barriers that have
                historically held us back.
              </strong>
            </p>
            <p>
              We are building pathways for every African, making life-changing
              technologies accessible to fuel a wave of progress that reaches
              every village, city, and nation across the continent. We believe
              that Africa's future lies in its own hands and that its potential
              is boundless. The sleeping giant within us all is ready to awaken
              and take bold steps forward, united by a shared purpose and an
              unwavering commitment to one another.
            </p>
          </div>
        </div>

        {/* Texte principal en dessous */}
        <div className="space-y-6 text-justify text-sm md:text-base">
          <p>
            <strong>Heritage</strong> is rooted in the power of diversity,
            harnessing the unique strengths and stories of Africans from all
            walks of life. We embrace a culture where ideas flourish, where
            innovation is nurtured, and where borders are transcended. We strive
            for a continent where every voice is heard and where dreams know no
            limitations, guided by a belief that no barrier—whether age, gender,
            nationality, or ideology—can restrain the boundless creativity and
            ambition within us.
          </p>
          <p>
            With a{" "}
            <strong className="font-semibold">
              foundation built on neutrality and transparency
            </strong>
            , we ensure that our associates, partners, and collaborators uphold
            these same values, respecting the integrity of our vision. Our
            critical infrastructures are designed to protect and celebrate
            creativity in the public domain, to be a platform where African
            ingenuity shines.
          </p>
          <p>
            Heritage is not just our gift to Africa; it is our legacy—a promise
            to future generations. Together, we are building a unified,
            inspired, and unstoppable Africa, a continent that will stand as a
            testament to the strength of its people and a beacon of hope for
            generations yet to come. This is our commitment, our mission, our
            heritage.
          </p>
        </div>

        {/* Image finale avec image PNG importée */}
        <div className="mt-12 flex justify-center">
          <div className="w-800 h-300 border border-[#f05a22] rounded-xl shadow-xl overflow-hidden">
            <img
              src={heritageImage}
              alt="Heritage Illustration"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
}
