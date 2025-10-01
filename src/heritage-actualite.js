import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import aliouImg from "./assets/img/Aliou-mbaye.jpg";

const actualites = [
  {
    id: 1,
    date: "01/03/2025",
    title: "Alioune Mbaye (Accel Tech), Agir Pour La Souveraineté Technologique de l'Afrique",
    subtitle: "Forbes Afrique",
    image: aliouImg,
    link: "https://forbesafrique.com/article/alioune-mbaye-accel-tech",
  },
  {
    id: 2,
    date: "01/03/2025",
    title: "Alioune Mbaye (Accel Tech), Agir Pour La Souveraineté Technologique de l'Afrique",
    subtitle: "Forbes Afrique",
    image: aliouImg,
    link: "https://forbesafrique.com/article/alioune-mbaye-accel-tech",
  },
  {
    id: 3,
    date: "01/03/2025",
    title: "Alioune Mbaye (Accel Tech), Agir Pour La Souveraineté Technologique de l'Afrique",
    subtitle: "Forbes Afrique",
    image: aliouImg,
    link: "https://forbesafrique.com/article/alioune-mbaye-accel-tech",
  },
];

const Actualites = () => {
  return (
    <section className="py-12 md:py-20 bg-gradient-to-b from-white to-orange-50/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* En-tête compact et élégant */}
        <motion.div
          className="text-center mb-10 md:mb-14"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="text-center mb-12">
            <div className="inline-block">
              <h2 className="text-transparent bg-clip-text bg-gradient-to-r from-orange-600 via-red-600 to-orange-500 font-bold text-3xl sm:text-5xl font-serif tracking-wide">
                ACTUALITÉS
              </h2>
              <div className="h-1 w-full bg-gradient-to-r from-transparent via-orange-500 to-transparent rounded-full mt-2"></div>
            </div>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
            L'Innovation en Afrique
          </h2>
          <p className="text-base md:text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Suivez les initiatives qui façonnent l'avenir technologique du continent
          </p>
        </motion.div>

        {/* Grille responsive optimisée */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {actualites.map((item, index) => (
            <motion.a
              key={item.id}
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 flex flex-col"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              {/* Image avec overlay gradient */}
              <div className="relative h-44 md:h-48 overflow-hidden bg-gray-100">
                <motion.img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.08 }}
                  transition={{ duration: 0.6 }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                {/* Badge date élégant */}
                <span className="absolute top-3 left-3 bg-white/95 backdrop-blur-sm text-gray-800 text-xs font-semibold px-3 py-1.5 rounded-full shadow-lg">
                  {item.date}
                </span>

                {/* Icône hover */}
                <div className="absolute top-3 right-3 w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transform scale-75 group-hover:scale-100 transition-all duration-300">
                  <ArrowUpRight className="w-4 h-4 text-white" />
                </div>
              </div>

              {/* Contenu optimisé */}
              <div className="p-5 flex flex-col flex-grow">
                <h3 className="text-sm md:text-base font-medium text-gray-800 leading-snug mb-3 line-clamp-3 group-hover:text-orange-600 transition-colors duration-300">
                  {item.title}
                </h3>

                <div className="mt-auto pt-3 border-t border-gray-100">
                  <p className="text-xs font-semibold text-orange-600 uppercase tracking-wide">
                    {item.subtitle}
                  </p>
                </div>
              </div>

              {/* Barre d'accent au survol */}
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-orange-500 to-orange-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
            </motion.a>
          ))}
        </div>

        {/* Bouton "Voir plus" optionnel */}
        <motion.div
          className="text-center mt-10"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
        >
          <button className="inline-flex items-center gap-2 px-6 py-3 bg-white border-2 border-orange-500 text-orange-600 font-semibold rounded-full hover:bg-orange-500 hover:text-white transition-all duration-300 shadow-sm hover:shadow-lg">
            Découvrir plus d'actualités
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default Actualites;