import React, { useState } from "react";
import {
  equipements,
  productsAndServices,
  references,
} from "../constants/product";
import { FaArrowRight } from "react-icons/fa";
import Zoom from "react-medium-image-zoom";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";

const Works = () => {
  const [showAllProducts, setShowAllProducts] = useState(false);
  const [showAllEquipements, setShowAllEquipements] = useState(false);
  const { t } = useTranslation();

  // Fixed toggle functions
  const toggleShowAllProducts = () => {
    setShowAllProducts((prev) => !prev);
  };
  const toggleShowAllEquipements = () => {
    setShowAllEquipements((prev) => !prev);
  };

  const visibleProducts = showAllProducts
    ? productsAndServices
    : productsAndServices.slice(0, 6);
  const visibleEquipements = showAllEquipements
    ? equipements
    : equipements.slice(0, 6);

  const cardVariants = {
    offscreen: { x: -50, opacity: 0 },
    onscreen: {
      x: 0,
      opacity: 1,
      transition: { type: "spring", bounce: 0.4, duration: 0.8 },
    },
  };

  const fadeInUp = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-200 text-gray-800">
      {/* Header */}
      <header className="bg-gradient-to-r from-green-700 via-teal-600 to-blue-600 text-white py-16 sm:py-20 px-4 sm:px-6 text-center shadow-2xl">
        <motion.h1
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight drop-shadow-md"
        >
          {t("works.title")}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-4 text-base sm:text-lg md:text-xl max-w-3xl mx-auto drop-shadow-sm"
        >
          {t("works.description")}
        </motion.p>
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-6 h-1 w-40 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full mx-auto shadow-inner"
        />
      </header>

      {/* Products and Services */}
      <section
        id="ProductsServices"
        className="relative py-12 sm:py-20 px-4 sm:px-6 overflow-hidden"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,_rgba(34,197,94,0.1)_0%,_rgba(255,255,255,0)_70%)] animate-pulse-slow" />
        <motion.h2
          initial="hidden"
          animate="visible"
          variants={fadeInUp}
          className="text-3xl sm:text-4xl font-extrabold text-green-800 text-center mb-10 sm:mb-16 drop-shadow-md"
        >
          {t("works.productsAndServices.title")}
        </motion.h2>
        <div className="max-w-7xl mx-auto relative z-10 space-y-6 sm:space-y-8">
          {visibleProducts.map((item, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              initial="offscreen"
              whileInView="onscreen"
              viewport={{ once: true, amount: 0.2 }}
              className="bg-white rounded-2xl shadow-xl border border-gray-200 hover:shadow-2xl transition-all duration-300 overflow-hidden flex flex-col sm:flex-row items-center"
            >
              <div className="relative w-full sm:w-1/3 h-40 sm:h-52 flex-shrink-0 overflow-hidden">
                <Zoom>
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover rounded-l-2xl transition-transform duration-500 hover:scale-105"
                  />
                </Zoom>
                <div className="absolute inset-0 bg-gradient-to-r from-green-600/20 to-transparent pointer-events-none" />
              </div>
              <div className="p-4 sm:p-6 flex flex-col flex-grow w-full sm:w-2/3 bg-gradient-to-b from-white to-gray-50">
                <h3 className="text-lg sm:text-xl font-semibold text-green-700 mb-2 sm:mb-3">
                  {item.title}
                </h3>
                <p className="text-sm sm:text-base text-gray-700 line-clamp-3">
                  {item.description}
                </p>
                <button className="mt-3 sm:mt-4 flex items-center text-green-600 hover:text-green-700 transition duration-300 self-start">
                  <span className="mr-2 text-sm sm:text-base">
                    {t("works.productsAndServices.learnMore")}
                  </span>
                  <FaArrowRight className="text-lg" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
      <motion.button
        onClick={toggleShowAllProducts}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="mt-10 sm:mt-12 block mx-auto text-base sm:text-lg text-green-600 bg-white border-2 border-green-600 rounded-full px-6 sm:px-8 py-2 sm:py-3 hover:bg-gradient-to-r hover:from-green-600 hover:to-teal-500 hover:text-white transition-all duration-300 shadow-md"
      >
        {showAllProducts ? t("works.showLess") : t("works.showAll")}
      </motion.button>
      <hr className="border-t-2 border-gray-300 my-12 sm:my-20 mx-12" />

      {/* Equipements and Controle */}
      <section
        id="EquipementControle"
        className="relative py-12 sm:py-20 px-4 sm:px-6 overflow-hidden"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,_rgba(34,197,94,0.1)_0%,_rgba(255,255,255,0)_70%)] animate-pulse-slow" />
        <motion.h2
          initial="hidden"
          animate="visible"
          variants={fadeInUp}
          className="text-3xl sm:text-4xl font-extrabold text-green-800 text-center mb-10 sm:mb-16 drop-shadow-md"
        >
          {t("works.EquipementsAndControle.title")}
        </motion.h2>
        <div className="max-w-7xl mx-auto relative z-10 space-y-6 sm:space-y-8">
          {visibleEquipements.map((item, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              initial="offscreen"
              whileInView="onscreen"
              viewport={{ once: true, amount: 0.2 }}
              className="bg-white rounded-2xl shadow-xl border border-gray-200 hover:shadow-2xl transition-all duration-300 overflow-hidden flex flex-col sm:flex-row items-center"
            >
              <div className="relative w-full sm:w-1/3 h-40 sm:h-52 flex-shrink-0 overflow-hidden">
                <Zoom>
                  <div className="w-full h-full rounded-full overflow-hidden transition-all duration-500 hover:scale-105">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </Zoom>
                <div className="absolute inset-0 bg-gradient-to-r from-teal-600/20 to-transparent pointer-events-none" />
              </div>
              <div className="p-4 sm:p-6 flex flex-col flex-grow w-full sm:w-2/3 bg-gradient-to-b from-white to-gray-50">
                <h3 className="text-lg sm:text-xl font-semibold text-green-700 mb-2 sm:mb-3">
                  {item.title}
                </h3>
                <p className="text-sm sm:text-base text-gray-700 line-clamp-3">
                  {item.description}
                </p>
                <button className="mt-3 sm:mt-4 flex items-center text-green-600 hover:text-green-700 transition duration-300 self-start">
                  <span className="mr-2 text-sm sm:text-base">
                    {t("works.EquipementsAndControle.learnMore")}
                  </span>
                  <FaArrowRight className="text-lg" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
      <motion.button
        onClick={toggleShowAllEquipements}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="mt-12 block mx-auto text-lg text-green-600 bg-white border-2 border-green-600 rounded-full px-8 py-3 hover:bg-green-600 hover:text-white transition-all duration-300 ease-in-out"
      >
        {showAllEquipements ? t("works.showLess") : t("works.showAll")}
      </motion.button>
      <hr className="border-t-2 border-gray-300 my-12 sm:my-20 mx-12" />

      {/* References */}
      <section
        id="References"
        className="relative bg-gradient-to-b from-gray-100 to-gray-200 py-12 sm:py-20 px-4 sm:px-6 overflow-hidden"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,_rgba(34,197,94,0.1)_0%,_rgba(255,255,255,0)_70%)] animate-pulse-slow" />
        <motion.h2
          initial="hidden"
          animate="visible"
          variants={fadeInUp}
          className="text-3xl sm:text-4xl font-extrabold text-green-800 text-center mb-10 sm:mb-16 drop-shadow-md"
        >
          {t("works.references.title")}
        </motion.h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 max-w-7xl mx-auto relative z-10">
          {references.map((ref, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              initial="offscreen"
              whileInView="onscreen"
              viewport={{ once: true, amount: 0.2 }}
              className="bg-white rounded-2xl shadow-xl border border-gray-200 hover:shadow-2xl transition-all duration-300 transform hover:scale-105 overflow-hidden"
            >
              <div className="p-4 sm:p-6 bg-gradient-to-b from-white to-gray-50">
                <h3 className="text-lg sm:text-xl font-semibold text-gray-800 mb-2 truncate">
                  {ref.client}
                </h3>
                <p className="text-sm sm:text-base text-gray-600 mt-2 line-clamp-3">
                  {ref.details}
                </p>
                <p className="text-xs sm:text-sm text-gray-400 mt-4">
                  {ref.year}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Works;
