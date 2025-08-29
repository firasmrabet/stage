import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay, EffectFade } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Cimage1, Cimage2, Cimage3 } from "../constants/constants";
import { motion } from "framer-motion";

const Home = ({ isDarkMode }) => {
  const { t } = useTranslation();
  const [, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const [, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const fadeInUp = { hidden: { opacity: 0, y: 50 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8 } } };
  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2 } },
  };
  const staggerItem = { hidden: { opacity: 0, y: 50 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } };

  return (
    <div className={`min-h-screen flex flex-col ${isDarkMode ? "bg-gray-900 text-white" : "bg-gradient-to-b from-gray-50 to-gray-200 text-gray-800"}`}>
      {/* Hero Slider */}
      <section className="relative w-full">
        <Swiper
          key={Math.random()}
          modules={[Navigation, Pagination, Autoplay, EffectFade]}
          autoplay={{ disableOnInteraction: false }}
          effect="fade"
          navigation={true}
          pagination={{ clickable: true }}
          fadeEffect={{ crossFade: true }}
          className="w-full h-screen"
        >
          {[Cimage1, Cimage2, Cimage3].map((src, index) => (
            <SwiperSlide key={index}>
              <div className="relative w-full h-screen">
                <img src={src} alt={`Slide ${index + 1}`} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-b from-black/50 to-black/70 flex flex-col justify-center items-center text-center px-4 sm:px-6">
                  <motion.h1
                    initial="hidden"
                    animate="visible"
                    variants={fadeInUp}
                    className="text-4xl sm:text-5xl md:text-7xl font-extrabold text-white drop-shadow-lg"
                  >
                    {index === 0 ? "Bienvenue à Bedoui Elec" : t("heroSubtitle")}
                  </motion.h1>
                  <motion.p
                    initial="hidden"
                    animate="visible"
                    variants={fadeInUp}
                    transition={{ delay: 0.2 }}
                    className="mt-4 text-base sm:text-lg md:text-2xl text-gray-200 max-w-3xl drop-shadow-md"
                  >
                    {t("heroSubtitle")}
                  </motion.p>
                  <motion.a
                    initial="hidden"
                    animate="visible"
                    variants={fadeInUp}
                    transition={{ delay: 0.4 }}
                    href="#company-info"
                    className="mt-6 px-6 sm:px-8 py-3 bg-gradient-to-r from-green-600 to-teal-500 text-white rounded-full text-lg font-semibold shadow-lg hover:from-green-700 hover:to-teal-600 transition-all duration-300 animate-bounce-slow"
                  >
                    {t("learnMore")}
                  </motion.a>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </section>

      {/* Company Info */}
      <section
        id="company-info"
        className="container mx-auto px-4 sm:px-6 py-12 sm:py-16 flex-grow dark:bg-gray-900"
      >
        <motion.h2
          initial="hidden"
          animate="visible"
          variants={fadeInUp}
          className="text-3xl sm:text-4xl font-extrabold text-green-800 dark:text-white text-center mb-10 sm:mb-12 drop-shadow-md"
        >
          {t("companyOverviewTitle")}
        </motion.h2>
        <motion.div
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="max-w-4xl mx-auto bg-white bg-opacity-20 backdrop-blur-lg p-6 sm:p-8 rounded-2xl shadow-xl border border-white/30 dark:bg-gray-800/20 text-center"
        >
          <motion.h2 variants={staggerItem} className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-4">
            {t("companyName")}
          </motion.h2>
          <p className="text-base sm:text-lg text-gray-700 dark:text-gray-300 leading-relaxed">{t("companyDescription")}</p>

          <motion.h3 variants={staggerItem} className="text-xl sm:text-2xl font-semibold text-gray-900 dark:text-white mt-8">
            {t("specializedServices")}
          </motion.h3>
          <ul className="mt-4 space-y-4 text-left">
            <li className="flex items-start gap-3">
              <span className="text-green-500 text-xl sm:text-2xl flex-shrink-0">🔹</span>
              <div>
                <span className="font-semibold text-gray-800 dark:text-gray-200">{t("electricalPanels.title")}</span>
                <p className="mt-1 text-sm sm:text-base text-gray-600 dark:text-gray-400">{t("electricalPanels.description")}</p>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-green-500 text-xl sm:text-2xl flex-shrink-0">🔹</span>
              <div>
                <span className="font-semibold text-gray-800 dark:text-gray-200">{t("assistanceMaintenance.title")}</span>
                <p className="mt-1 text-sm sm:text-base text-gray-600 dark:text-gray-400">{t("assistanceMaintenance.description")}</p>
              </div>
            </li>
          </ul>

          <motion.h3 variants={staggerItem} className="text-xl sm:text-2xl font-semibold text-gray-900 dark:text-white mt-8">
            {t("otherActivities")}
          </motion.h3>
          <ul className="mt-4 space-y-4 text-left">
            <li className="flex items-start gap-3">
              <span className="text-yellow-500 text-xl sm:text-2xl flex-shrink-0">⚡</span>
              <div>
                <span className="font-semibold text-gray-800 dark:text-gray-200">{t("pcbTransformers.title")}</span>
                <p className="mt-1 text-sm sm:text-base text-gray-600 dark:text-gray-400">{t("pcbTransformers.description")}</p>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-yellow-500 text-xl sm:text-2xl flex-shrink-0">⚡</span>
              <div>
                <span className="font-semibold text-gray-800 dark:text-gray-200">{t("tariffModifications.title")}</span>
                <p className="mt-1 text-sm sm:text-base text-gray-600 dark:text-gray-400">{t("tariffModifications.description")}</p>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-yellow-500 text-xl sm:text-2xl flex-shrink-0">⚡</span>
              <div>
                <span className="font-semibold text-gray-800 dark:text-gray-200">{t("capacitorBanks.title")}</span>
                <p className="mt-1 text-sm sm:text-base text-gray-600 dark:text-gray-400">{t("capacitorBanks.description")}</p>
              </div>
            </li>
          </ul>
        </motion.div>
      </section>

      {/* Mission */}
      <section
        id="mission"
        className="relative bg-gradient-to-b from-gray-100 to-gray-200 dark:bg-gradient-to-b dark:from-gray-800 dark:to-gray-900 py-12 sm:py-16 flex-grow overflow-hidden"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,_rgba(34,197,94,0.1)_0%,_rgba(255,255,255,0)_70%)] animate-pulse-slow dark:bg-[radial-gradient(circle_at_50%_50%,_rgba(34,197,94,0.1)_0%,_rgba(34,64,74,0)_70%)]" />
        <div className="container mx-auto px-4 sm:px-6 text-center relative z-10">
          <motion.h2
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
            className="text-3xl sm:text-4xl font-extrabold text-green-800 dark:text-white mb-8 sm:mb-10 drop-shadow-md"
          >
            {t("missionTitle")}
          </motion.h2>
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
            className="overflow-x-auto"
          >
            <table className="min-w-full bg-white bg-opacity-20 backdrop-blur-lg dark:bg-gray-800/20 rounded-2xl shadow-xl border border-white/30 border-separate border-spacing-0">
              <thead>
                <tr className="bg-gradient-to-r from-green-600 to-teal-500 text-white">
                  <th className="px-4 sm:px-6 py-3 text-center border-r border-gray-300 dark:border-gray-600 text-sm sm:text-base">
                    {t("feature")}
                  </th>
                  <th className="px-4 sm:px-6 py-3 text-center text-sm sm:text-base">{t("description")}</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { feature: t("reliability"), desc: t("reliabilityDescription") },
                  { feature: t("innovation"), desc: t("innovationDescription") },
                  { feature: t("security"), desc: t("securityDescription") },
                  { feature: t("customization"), desc: t("customizationDescription") },
                ].map((row, index) => (
                  <tr
                    key={index}
                    className="odd:bg-white even:bg-gray-50 dark:odd:bg-gray-800 dark:even:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors duration-300"
                  >
                    <td className="px-4 sm:px-6 py-4 text-gray-800 dark:text-gray-100 font-medium border-r border-gray-300 dark:border-gray-600 text-sm sm:text-base">
                      {row.feature}
                    </td>
                    <td className="px-4 sm:px-6 py-4 text-gray-600 dark:text-gray-300 text-sm sm:text-base">{row.desc}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </motion.div>
        </div>
      </section>

      {/* Offerings */}
      <section
        id="offerings"
        className="container mx-auto px-4 sm:px-6 py-12 sm:py-16 text-gray-800 dark:text-gray-300 flex-grow"
      >
        <motion.h2
          initial="hidden"
          animate="visible"
          variants={fadeInUp}
          className="text-3xl sm:text-4xl font-extrabold text-green-800 dark:text-white text-center mb-10 sm:mb-12 drop-shadow-md"
        >
          {t("offeringsTitle")}
        </motion.h2>
        <motion.div
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
        >
          {[
            { title: t("electricPanels"), description: t("electricPanelsDescription") },
            { title: t("maintenanceServices"), description: t("maintenanceServicesDescription") },
            { title: t("industrialElectricalInstallations"), description: t("industrialElectricalInstallationsDescription") },
            { title: t("industrialLighting"), description: t("industrialLightingDescription") },
            {
              title: t("posteTransformateur"),
              description: (
                <ul className="list-disc list-inside space-y-2 pl-4 sm:pl-5 text-gray-700 dark:text-gray-300 text-sm sm:text-base">
                  <li>{t("posteTransformateurDescription.changeKit")}</li>
                  <li>{t("posteTransformateurDescription.transformerTest")}</li>
                  <li>{t("posteTransformateurDescription.regeneration")}</li>
                  <li>{t("posteTransformateurDescription.oilAnalysis")}</li>
                  <li>{t("posteTransformateurDescription.drying")}</li>
                  <li>{t("posteTransformateurDescription.generalMaintenance")}</li>
                </ul>
              ),
            },
            { title: t("batterieCondensateur"), description: t("batterieCondensateurDescription") },
          ].map((item, index) => (
            <motion.div
              key={index}
              variants={staggerItem}
              className="relative bg-white bg-opacity-20 backdrop-blur-lg p-6 sm:p-8 rounded-2xl shadow-xl border border-white/30 dark:bg-gray-800/20 hover:shadow-2xl transition-all duration-300 transform hover:scale-105 overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-green-100/50 to-teal-100/20 dark:from-gray-700/50 dark:to-teal-900/20 z-0" />
              <h3 className="text-xl sm:text-2xl font-semibold mb-4 text-green-700 dark:text-white relative z-10 drop-shadow-sm">
                {item.title}
              </h3>
              <div className="relative z-10">{item.description}</div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Values */}
      <section
        id="values"
        className="relative bg-gradient-to-b from-green-50 to-teal-50 dark:bg-gradient-to-b dark:from-gray-800 dark:to-teal-900 py-10 sm:py-16 flex-grow overflow-hidden"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,_rgba(34,197,94,0.1)_0%,_rgba(255,255,255,0)_70%)] animate-pulse-slow dark:bg-[radial-gradient(circle_at_50%_50%,_rgba(34,197,94,0.1)_0%,_rgba(34,64,74,0)_70%)]" />
        <div className="container mx-auto px-4 sm:px-6 relative z-10">
          <motion.h2
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
            className="text-3xl sm:text-4xl font-extrabold text-green-800 dark:text-white text-center mb-10 sm:mb-12 drop-shadow-md"
          >
            {t("valuesTitle")}
          </motion.h2>
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8"
          >
            {[
              { title: t("quality"), description: t("qualityDescription") },
              { title: t("innovation"), description: t("innovationDescription") },
              { title: t("customerSatisfaction"), description: t("customerSatisfactionDescription") },
            ].map((item, index) => (
              <motion.div
                key={index}
                variants={staggerItem}
                className="relative bg-white bg-opacity-20 backdrop-blur-lg p-6 sm:p-8 rounded-2xl shadow-xl border border-white/30 dark:bg-gray-800/20 hover:shadow-2xl transition-all duration-300 transform hover:scale-105 overflow-hidden text-center"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-green-100/50 to-teal-100/20 dark:from-gray-700/50 dark:to-teal-900/20 z-0" />
                <h3 className="text-xl sm:text-2xl font-semibold mb-4 text-green-700 dark:text-white relative z-10 drop-shadow-sm">
                  {item.title}
                </h3>
                <p className="text-base sm:text-lg text-gray-600 dark:text-gray-300 relative z-10">{item.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;