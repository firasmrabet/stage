import React, { useEffect, useState } from "react";
import {
  FaUsers,
  FaHandshake,
  FaHistory,
  FaBuilding,
  FaIndustry,
  FaClock,
  FaCalendarAlt,
  FaUtensils,
  FaDoorOpen,
  FaDoorClosed,
  FaStarAndCrescent,
  FaMoon,
} from "react-icons/fa";
import { clients, suppliers } from "../constants/constants";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Autoplay } from "swiper/modules";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import moment from "moment/moment";

function About() {
  const { t } = useTranslation();
  const [timeLeftSociety, setTimeLeftSociety] = useState({ hours: 0, minutes: 0 });
  const [timeLeftIndustry, setTimeLeftIndustry] = useState({ hours: 0, minutes: 0 });
  const [isOpenSociety, setIsOpenSociety] = useState(false);
  const [isOpenIndustry, setIsOpenIndustry] = useState(false);
  const [isLunchSociety, setIsLunchSociety] = useState(false);
  const [isLunchIndustry, setIsLunchIndustry] = useState(false);
  const [currentTime, setCurrentTime] = useState(moment().format("HH:mm:ss"));
  const [currentDate, setCurrentDate] = useState(moment().format("MMMM Do YYYY"));
  const [daysToRamadan, setDaysToRamadan] = useState(0);

  const calculateRemainingTime = () => {
    const now = moment();
    const dayOfWeek = now.day();

    const societyOpeningTime = moment().set({ hour: 8, minute: 0, second: 0 });
    const societyClosingTime = moment().set({ hour: 17, minute: 0, second: 0 });
    const societyLunchStart = moment().set({ hour: 12, minute: 0, second: 0 });
    const societyLunchEnd = moment().set({ hour: 13, minute: 0, second: 0 });

    const industryOpeningTime = moment().set({ hour: 7, minute: 30, second: 0 });
    const industryClosingTime = moment().set({ hour: 17, minute: 0, second: 0 });
    const industryLunchStart = moment().set({ hour: 13, minute: 0, second: 0 });
    const industryLunchEnd = moment().set({ hour: 14, minute: 0, second: 0 });

    const ramadanStart = moment("2025-03-01");
    setDaysToRamadan(Math.max(0, Math.ceil(ramadanStart.diff(now, "days"))));

    if (dayOfWeek === 0) {
      setTimeLeftSociety({ hours: null, minutes: null });
      setIsOpenSociety(false);
    } else {
      if (now.isBetween(societyLunchStart, societyLunchEnd)) {
        setIsLunchSociety(true);
        const remainingLunchTime = societyLunchEnd.diff(now, "minutes");
        setTimeLeftSociety({ hours: Math.floor(remainingLunchTime / 60), minutes: remainingLunchTime % 60 });
      } else if (now.isBefore(societyOpeningTime)) {
        setIsLunchSociety(false);
        const remainingTime = societyOpeningTime.diff(now, "minutes");
        setTimeLeftSociety({ hours: Math.floor(remainingTime / 60), minutes: remainingTime % 60 });
      } else if (now.isAfter(societyClosingTime)) {
        setIsLunchSociety(false);
        setTimeLeftSociety({ hours: null, minutes: null });
        setIsOpenSociety(false);
      } else {
        setIsLunchSociety(false);
        const remainingTime = societyClosingTime.diff(now, "minutes");
        setTimeLeftSociety({ hours: Math.floor(remainingTime / 60), minutes: remainingTime % 60 });
        setIsOpenSociety(true);
      }
    }

    if (dayOfWeek === 0) {
      setTimeLeftIndustry({ hours: null, minutes: null });
      setIsOpenIndustry(false);
    } else {
      if (now.isBetween(industryLunchStart, industryLunchEnd)) {
        setIsLunchIndustry(true);
        const remainingLunchTime = industryLunchEnd.diff(now, "minutes");
        setTimeLeftIndustry({ hours: Math.floor(remainingLunchTime / 60), minutes: remainingLunchTime % 60 });
      } else if (now.isBefore(industryOpeningTime)) {
        setIsLunchIndustry(false);
        const remainingTime = industryOpeningTime.diff(now, "minutes");
        setTimeLeftIndustry({ hours: Math.floor(remainingTime / 60), minutes: remainingTime % 60 });
      } else if (now.isAfter(industryClosingTime)) {
        setIsLunchIndustry(false);
        setTimeLeftIndustry({ hours: null, minutes: null });
        setIsOpenIndustry(false);
      } else {
        setIsLunchIndustry(false);
        const remainingTime = industryClosingTime.diff(now, "minutes");
        setTimeLeftIndustry({ hours: Math.floor(remainingTime / 60), minutes: remainingTime % 60 });
        setIsOpenIndustry(true);
      }
    }
  };

  useEffect(() => {
    calculateRemainingTime();
    const interval = setInterval(calculateRemainingTime, 60000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(moment().format("HH:mm:ss"));
      setCurrentDate(moment().format("MMMM Do YYYY"));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const calculateProgress = (timeLeft, isLunch) => {
    if (timeLeft.hours === null || timeLeft.minutes === null) return 0;
    const totalMinutes = timeLeft.hours * 60 + timeLeft.minutes;
    const maxMinutes = isLunch ? 60 : 9.5 * 60;
    return ((maxMinutes - totalMinutes) / maxMinutes) * 100;
  };

  const fadeInUp = { hidden: { opacity: 0, y: 50 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8 } } };
  const fadeIn = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { duration: 0.8 } } };

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-b from-gray-50 to-gray-200">
      {/* Header */}
      <header className="bg-gradient-to-r from-green-700 via-teal-600 to-blue-600 text-white py-16 px-6 text-center shadow-2xl">
        <motion.h1
          initial="hidden"
          animate="visible"
          variants={fadeInUp}
          className="text-5xl md:text-6xl font-extrabold tracking-tight drop-shadow-md"
        >
          {t("about.title")}
        </motion.h1>
        <motion.p
          initial="hidden"
          animate="visible"
          variants={fadeInUp}
          transition={{ delay: 0.2 }}
          className="mt-4 text-lg md:text-xl max-w-3xl mx-auto drop-shadow-sm"
        >
          {t("about.description")}
        </motion.p>
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeInUp}
          transition={{ delay: 0.4 }}
          className="mt-6 h-1 w-40 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full mx-auto shadow-inner"
        />
      </header>

      {/* Main Content */}
      <div className="py-16 px-4 sm:px-8 lg:px-16">
        <div className="container mx-auto max-w-7xl">
          {/* History Section */}
          <motion.div initial="hidden" animate="visible" variants={fadeInUp} className="mb-20">
            <h2 className="text-4xl font-extrabold text-green-800 flex items-center gap-4 mb-8">
              <FaHistory className="text-teal-600 text-3xl" /> {t("about.history.title")}
            </h2>
            <div className="bg-white bg-opacity-90 backdrop-blur-md p-8 rounded-2xl shadow-xl border border-gray-200">
              <p className="text-lg text-gray-700 leading-relaxed">{t("about.history.description")}</p>
            </div>
          </motion.div>

          {/* Clients Section */}
          <motion.div initial="hidden" animate="visible" variants={fadeIn} className="mb-20">
            <h2 className="text-4xl font-extrabold text-green-800 flex items-center justify-center gap-4 mb-10">
              <FaUsers className="text-indigo-600 text-3xl" /> {t("about.clients.title")}
            </h2>
            <Swiper
              modules={[Autoplay]}
              autoplay={{ delay: 3000 }}
              spaceBetween={25}
              slidesPerView={2}
              breakpoints={{ 640: { slidesPerView: 3 }, 768: { slidesPerView: 4 }, 1024: { slidesPerView: 6 } }}
              className="max-w-full"
            >
              {clients.map((client, index) => (
                <SwiperSlide key={index}>
                  <div className="bg-white bg-opacity-80 backdrop-blur-sm p-6 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 border-t-4 border-indigo-500">
                    <img src={client.src} alt={client.alt} className="w-full h-24 object-contain" />
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </motion.div>

          {/* Suppliers Section */}
          <motion.div initial="hidden" animate="visible" variants={fadeIn} className="mb-20">
            <h2 className="text-4xl font-extrabold text-green-800 flex items-center justify-center gap-4 mb-10">
              <FaHandshake className="text-yellow-600 text-3xl" /> {t("about.suppliers.title")}
            </h2>
            <Swiper
              modules={[Autoplay]}
              autoplay={{ delay: 3000 }}
              spaceBetween={25}
              slidesPerView={2}
              breakpoints={{ 640: { slidesPerView: 3 }, 768: { slidesPerView: 4 }, 1024: { slidesPerView: 6 } }}
              className="max-w-full"
            >
              {suppliers.map((supply, index) => (
                <SwiperSlide key={index}>
                  <div className="bg-white bg-opacity-80 backdrop-blur-sm p-6 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 border-t-4 border-yellow-500">
                    <img src={supply.src} alt={supply.alt} className="w-full h-24 object-contain" />
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </motion.div>

          {/* Time Section */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
            className="relative py-16 px-6 bg-gradient-to-br from-teal-50 via-green-50 to-blue-50 rounded-3xl shadow-2xl overflow-hidden"
          >
            {/* Animated Background */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,_rgba(34,197,94,0.1)_0%,_rgba(255,255,255,0)_70%)] animate-pulse-slow" />
            <h2 className="text-4xl md:text-5xl font-extrabold text-green-800 flex items-center justify-center gap-4 mb-12 drop-shadow-md">
              <FaClock className="text-orange-600 text-4xl animate-spin-slow" /> {t("about.horaire.title")}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-6xl mx-auto">
              {/* Society Hours */}
              <div className="relative bg-white bg-opacity-20 backdrop-blur-lg p-8 rounded-2xl shadow-xl border border-white/30 hover:shadow-2xl transition-all duration-300">
                <div className="absolute inset-0 bg-gradient-to-br from-yellow-100/50 to-orange-100/20 z-0" />
                <FaBuilding className="text-yellow-500 text-5xl mb-6 mx-auto relative z-10 animate-bounce-slow" />
                <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center relative z-10 drop-shadow-sm">{t("about.horaire.society")}</h3>
                <div className="space-y-5 text-center relative z-10">
                  <div>
                    <p className="text-sm text-gray-700 font-medium">{t("about.horaire.mondayToFridaySociety")}</p>
                    <p className="text-lg text-green-700 font-semibold">{t("about.horaire.societyHours")}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-700 font-medium">{t("about.horaire.saturdaySociety")}</p>
                    <p className="text-lg text-green-700 font-semibold">{t("about.horaire.saturdaySocietyHours")}</p>
                  </div>
                  <p className="text-sm text-yellow-700 font-medium">{t("about.horaire.lunchPauseSoc")}</p>
                </div>
                <div className="mt-8 relative z-10">
                  <p className="text-base font-semibold text-gray-800 flex items-center justify-center gap-3 drop-shadow-sm">
                    {isLunchSociety ? (
                      <>
                        <FaUtensils className="text-yellow-500 animate-pulse" /> {t("about.horaire.lunchTimeSociety")}
                      </>
                    ) : isOpenSociety ? (
                      <>
                        <FaDoorOpen className="text-green-500 animate-bounce-slow" /> {t("about.horaire.openSociety")}
                      </>
                    ) : (
                      <>
                        <FaDoorClosed className="text-red-500" /> {t("about.horaire.closed")}
                      </>
                    )}
                  </p>
                  <div className="mt-6 relative w-40 h-40 mx-auto">
                    <svg className="w-full h-full" viewBox="0 0 36 36">
                      <circle cx="18" cy="18" r="16" fill="none" stroke="#e5e7eb" strokeWidth="2" />
                      <circle
                        cx="18"
                        cy="18"
                        r="16"
                        fill="none"
                        stroke="url(#grad-society)"
                        strokeWidth="2"
                        strokeDasharray="100"
                        strokeDashoffset={100 - calculateProgress(timeLeftSociety, isLunchSociety)}
                        strokeLinecap="round"
                        transform="rotate(-90 18 18)"
                        className="drop-shadow-md"
                      />
                      <defs>
                        <linearGradient id="grad-society" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" style={{ stopColor: "#facc15", stopOpacity: 1 }} />
                          <stop offset="100%" style={{ stopColor: "#f97316", stopOpacity: 1 }} />
                        </linearGradient>
                      </defs>
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-gray-900">
                      <span className="text-2xl font-extrabold drop-shadow-sm">
                        {timeLeftSociety.hours !== null ? `${timeLeftSociety.hours}h ${timeLeftSociety.minutes}m` : "Closed"}
                      </span>
                      <span className="text-sm font-medium text-gray-700">
                        {isLunchSociety ? "Lunch Left" : "Time Left"}
                      </span>
                    </div>
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                      <div className="w-44 h-44 bg-yellow-300/20 rounded-full animate-pulse-slow blur-xl" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Industry Hours */}
              <div className="relative bg-white bg-opacity-20 backdrop-blur-lg p-8 rounded-2xl shadow-xl border border-white/30 hover:shadow-2xl transition-all duration-300">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-100/50 to-teal-100/20 z-0" />
                <FaIndustry className="text-blue-500 text-5xl mb-6 mx-auto relative z-10 animate-bounce-slow" />
                <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center relative z-10 drop-shadow-sm">{t("about.horaire.industry")}</h3>
                <div className="space-y-5 text-center relative z-10">
                  <div>
                    <p className="text-sm text-gray-700 font-medium">{t("about.horaire.mondayToFridayIndustry")}</p>
                    <p className="text-lg text-green-700 font-semibold">{t("about.horaire.industryHours")}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-700 font-medium">{t("about.horaire.saturdayIndustry")}</p>
                    <p className="text-lg text-green-700 font-semibold">{t("about.horaire.saturdayIndustryHours")}</p>
                  </div>
                  <p className="text-sm text-blue-700 font-medium">{t("about.horaire.lunchPauseIn")}</p>
                </div>
                <div className="mt-8 relative z-10">
                  <p className="text-base font-semibold text-gray-800 flex items-center justify-center gap-3 drop-shadow-sm">
                    {isLunchIndustry ? (
                      <>
                        <FaUtensils className="text-yellow-500 animate-pulse" /> {t("about.horaire.lunchTimeIndus")}
                      </>
                    ) : isOpenIndustry ? (
                      <>
                        <FaDoorOpen className="text-green-500 animate-bounce-slow" /> {t("about.horaire.openIndustry")}
                      </>
                    ) : (
                      <>
                        <FaDoorClosed className="text-red-500" /> {t("about.horaire.closed")}
                      </>
                    )}
                  </p>
                  <div className="mt-6 relative w-40 h-40 mx-auto">
                    <svg className="w-full h-full" viewBox="0 0 36 36">
                      <circle cx="18" cy="18" r="16" fill="none" stroke="#e5e7eb" strokeWidth="2" />
                      <circle
                        cx="18"
                        cy="18"
                        r="16"
                        fill="none"
                        stroke="url(#grad-industry)"
                        strokeWidth="2"
                        strokeDasharray="100"
                        strokeDashoffset={100 - calculateProgress(timeLeftIndustry, isLunchIndustry)}
                        strokeLinecap="round"
                        transform="rotate(-90 18 18)"
                        className="drop-shadow-md"
                      />
                      <defs>
                        <linearGradient id="grad-industry" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" style={{ stopColor: "#3b82f6", stopOpacity: 1 }} />
                          <stop offset="100%" style={{ stopColor: "#06b6d4", stopOpacity: 1 }} />
                        </linearGradient>
                      </defs>
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-gray-900">
                      <span className="text-2xl font-extrabold drop-shadow-sm">
                        {timeLeftIndustry.hours !== null ? `${timeLeftIndustry.hours}h ${timeLeftIndustry.minutes}m` : "Closed"}
                      </span>
                      <span className="text-sm font-medium text-gray-700">
                        {isLunchIndustry ? "Lunch Left" : "Time Left"}
                      </span>
                    </div>
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                      <div className="w-44 h-44 bg-blue-300/20 rounded-full animate-pulse-slow blur-xl" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Live Time and Ramadan */}
              <div className="relative bg-white bg-opacity-20 backdrop-blur-lg p-8 rounded-2xl shadow-xl border border-white/30 hover:shadow-2xl transition-all duration-300">
                <div className="absolute inset-0 bg-gradient-to-br from-purple-100/50 to-indigo-100/20 z-0" />
                <FaCalendarAlt className="text-purple-500 text-5xl mb-6 mx-auto relative z-10 animate-bounce-slow" />
                <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center relative z-10 drop-shadow-sm">{t("about.horaire.liveTimeDate")}</h3>
                <div className="space-y-8 text-center relative z-10">
                  <div>
                    <p className="text-sm text-gray-700 font-medium">{t("about.horaire.currentTime")}</p>
                    <p className="text-4xl font-extrabold text-purple-700 bg-gradient-to-r from-purple-500 to-indigo-500 bg-clip-text text-transparent animate-pulse">
                      {currentTime}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-700 font-medium">{t("about.horaire.currentDate")}</p>
                    <p className="text-2xl font-semibold text-purple-700">{currentDate}</p>
                  </div>
                  {/* <div>
                    <p className="text-sm text-gray-700 font-medium">{t("about.horaire.RamadanTime")}</p>
                    <div className="flex items-center justify-center gap-3 mt-2">
                      <FaMoon className="text-yellow-400 text-3xl animate-spin-slow" />
                      <FaStarAndCrescent className="text-yellow-600 text-3xl animate-pulse" />
                    </div>
                    <p className="mt-4 text-2xl font-extrabold text-purple-700 bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
                      {daysToRamadan > 0 ? `${daysToRamadan} ${t("about.horaire.daysToRamadan")}` : "Ramadan Mubarak!"}
                    </p>
                  </div> */}
                </div>
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="w-52 h-52 bg-purple-300/20 rounded-full animate-pulse-slow blur-xl" />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

export default About;