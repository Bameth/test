import React from 'react';
import {
  FaFacebookF,
  FaLinkedinIn,
  FaYoutube,
  FaPhoneAlt,
  FaEnvelope,
  FaDribbble,
  FaLink
} from 'react-icons/fa';
import accelLogo from "./assets/img/logo-accel.png";

const Footer = () => {
  return (
    <div className="relative mt-10">
      {/* Footer Section */}
      <footer className="bg-[#1c1c1c] text-white p-10 rounded-xl border-2  w-full mx-auto relative z-10">
        <div className="flex flex-col md:flex-row justify-between text-white">
          
          {/* Powered By */}
          <div className="mb-8 md:mb-0">
            <h2 className="text-xl font-bold mb-4 ">Powered By</h2>
            <img
            src={accelLogo} // <-- Modifie ce chemin selon ton projet
            alt="Logo"
            className="h-20 mt-2" // Ajuste `h-10` selon la taille que tu veux
  />
          </div>

          {/* Liens utiles */}
          {/* Liens utiles */}
<div className="mb-8 md:mb-0">
  <h2 className="text-xl font-bold mb-4">Liens utiles</h2>
  <ul className="space-y-2 text-gray-200">
    <li className="flex items-center gap-2">
      <FaLink className="text-white" />
      <a
        href="https://www.redhat.com/fr/technologies/linux-platforms/enterprise-linux"
        target="_blank"
        rel="noopener noreferrer"
        className="hover:underline"
      >
        Red Hat Enterprise Linux
      </a>
    </li>
    <li className="flex items-center gap-2">
      <FaLink className="text-white" />
      <a
        href="https://www.redhat.com/fr/technologies/cloud-computing/openshift/openshift-ai"
        target="_blank"
        rel="noopener noreferrer"
        className="hover:underline"
      >
        OpenShift AI
      </a>
    </li>
    <li className="flex items-center gap-2">
      <FaLink className="text-white" />
      <a
        href="https://cloud.heritage.africa/fr/"
        target="_blank"
        rel="noopener noreferrer"
        className="hover:underline"
      >
        Heritage Cloud
      </a>
    </li>
  </ul>
</div>

          {/* Contacts */}
          <div>
            <h2 className="text-xl font-bold mb-4">Contacts</h2>
            <ul className="space-y-2 text-gray-200">
              <li className="flex items-center gap-2">
                <FaPhoneAlt />
                <span>+221 33 820 83 83</span>
              </li>
              <li className="flex items-center gap-2">
                <FaEnvelope />
                <span>info@accel-tech.net</span>
              </li>
              <li className="flex items-center gap-2">
                <FaDribbble />
                <span>165 virage, Route de l'aéroport, Dakar, Sénégal</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Social Icons */}
        <div className="flex justify-center space-x-8 mt-10 text-orange-500 text-2xl">
          <FaFacebookF />
          <FaLinkedinIn />
          <FaYoutube />
        </div>
      </footer>

      {/* Orange bar starting at half the height of the footer */}
      {/* <div className="absolute top-1/2 left-0 w-full h-[300px] bg-[#f6ecd9] -z-0"></div> */}
    </div>
  );
};

export default Footer;
