import React, { useState } from 'react';
import { FaBriefcase, FaCogs, FaTimes, FaEnvelope, FaUser, FaComment, FaSpinner, FaMapMarkerAlt, FaPhone, FaEnvelopeOpen } from 'react-icons/fa';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import { sendEmailRequest, sendEmailFailure, resetSuccessState } from '../store/email/emailSlice';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';

function ContactUs() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeForm, setActiveForm] = useState('');
  const [, setLoading] = useState(false);
  const { register, handleSubmit, formState: { errors }, reset } = useForm();
  const { sending } = useSelector((state) => state.email);
  const { success } = useSelector((state) => state.email);
  const dispatch = useDispatch();
  const { t } = useTranslation();

  const openModal = (type) => {
    setActiveForm(type);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setActiveForm('');
    reset();
  };

  const onSubmit = async (data) => {
    const formType = activeForm === 'Commercial' ? 1 : 2;
    const formData = {
      type: formType,
      sender: data.email,
      name: data.name,
      message: data.message,
    };

    try {
      setLoading(true);
      dispatch(sendEmailRequest(formData));
    } catch (error) {
      dispatch(sendEmailFailure(error.message));
    }
  };

  // Close modal 2s after successful send
  React.useEffect(() => {
    let timer;
    if (success === true) {
      timer = setTimeout(() => {
        closeModal();
        // Reset success state in the slice
        dispatch(resetSuccessState());
      }, 2000);
    }
    return () => clearTimeout(timer);
  }, [success]);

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
          {t("contact.title")}
        </motion.h1>
        <motion.p
          initial="hidden"
          animate="visible"
          variants={fadeInUp}
          transition={{ delay: 0.2 }}
          className="mt-4 text-lg md:text-xl max-w-3xl mx-auto drop-shadow-sm"
        >
          {t("contact.description")}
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
      <div className="flex-grow py-16 px-4 sm:px-8 lg:px-16">
        <div className="container mx-auto max-w-7xl">
          {/* Service Cards */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
            className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-20"
          >
            <div
              className="relative bg-white bg-opacity-20 backdrop-blur-lg p-10 rounded-2xl shadow-xl border border-white/30 hover:shadow-2xl transition-all duration-300 cursor-pointer transform hover:scale-105 overflow-hidden"
              onClick={() => openModal('Commercial')}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-green-100/50 to-teal-100/20 z-0" />
              <FaBriefcase className="text-green-600 text-6xl mb-6 mx-auto relative z-10 animate-bounce-slow" />
              <h2 className="text-3xl font-bold text-gray-900 text-center mb-4 relative z-10 drop-shadow-sm">
                {t("contact.commercial.title")}
              </h2>
              <p className="text-lg text-gray-700 text-center relative z-10">
                {t("contact.commercial.description")}
              </p>
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-52 h-52 bg-green-300/20 rounded-full animate-pulse-slow blur-xl" />
              </div>
            </div>

            <div
              className="relative bg-white bg-opacity-20 backdrop-blur-lg p-10 rounded-2xl shadow-xl border border-white/30 hover:shadow-2xl transition-all duration-300 cursor-pointer transform hover:scale-105 overflow-hidden"
              onClick={() => openModal('Technical')}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-yellow-100/50 to-orange-100/20 z-0" />
              <FaCogs className="text-yellow-600 text-6xl mb-6 mx-auto relative z-10 animate-spin-slow" />
              <h2 className="text-3xl font-bold text-gray-900 text-center mb-4 relative z-10 drop-shadow-sm">
                {t("contact.technical.title")}
              </h2>
              <p className="text-lg text-gray-700 text-center relative z-10">
                {t("contact.technical.description")}
              </p>
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-52 h-52 bg-yellow-300/20 rounded-full animate-pulse-slow blur-xl" />
              </div>
            </div>
          </motion.div>

          {/* Location Section */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeIn}
            className="relative bg-gradient-to-br from-teal-50 to-blue-50 p-6 sm:p-10 rounded-3xl shadow-2xl overflow-hidden"
            id="location"
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,_rgba(34,197,94,0.1)_0%,_rgba(255,255,255,0)_70%)] animate-pulse-slow" />
            <h2 className="text-3xl sm:text-4xl font-extrabold text-green-800 text-center mb-8 sm:mb-10 drop-shadow-md">
              {t("contact.location.title")}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-10 relative z-10">
              {/* Contact Details */}
              <div className="bg-white bg-opacity-20 backdrop-blur-lg p-6 sm:p-8 rounded-2xl shadow-xl border border-white/30 flex flex-col space-y-4 sm:space-y-6">
                <div className="flex items-start space-x-3 sm:space-x-4">
                  <FaMapMarkerAlt className="text-green-600 text-xl sm:text-2xl animate-bounce-slow flex-shrink-0 mt-1" />
                  <p className="text-sm sm:text-lg text-gray-700 break-words">{t("contact.location.address")}</p>
                </div>
                <div className="flex items-start space-x-3 sm:space-x-4">
                  <FaPhone className="text-green-600 text-xl sm:text-2xl animate-pulse flex-shrink-0 mt-1" />
                  <p className="text-sm sm:text-lg text-gray-700">
                    <a href={`tel:${t("contact.location.phone")}`} className="hover:text-green-800 transition break-words">
                      {t("contact.location.phone")}
                    </a>
                  </p>
                </div>
                <div className="flex items-start space-x-3 sm:space-x-4">
                  <FaPhone className="text-green-600 text-xl sm:text-2xl animate-pulse flex-shrink-0 mt-1" />
                  <p className="text-sm sm:text-lg text-gray-700">
                    <a href={`tel:${t("contact.location.phone1")}`} className="hover:text-green-800 transition break-words">
                      {t("contact.location.phone1")}
                    </a>
                  </p>
                </div>
                <div className="flex items-start space-x-3 sm:space-x-4">
                  <FaPhone className="text-green-600 text-xl sm:text-2xl animate-pulse flex-shrink-0 mt-1" />
                  <p className="text-sm sm:text-lg text-gray-700">
                    <a href={`tel:${t("contact.location.phone2")}`} className="hover:text-green-800 transition break-words">
                      {t("contact.location.phone2")}
                    </a>
                  </p>
                </div>
                <div className="flex items-start space-x-3 sm:space-x-4">
                  <FaEnvelopeOpen className="text-green-600 text-xl sm:text-2xl animate-bounce-slow flex-shrink-0 mt-1" />
                  <p className="text-sm sm:text-lg text-gray-700 break-words">{t("contact.location.email")}</p>
                </div>
                <div className="flex items-start space-x-3 sm:space-x-4">
                  <FaEnvelopeOpen className="text-green-600 text-xl sm:text-2xl animate-bounce-slow flex-shrink-0 mt-1" />
                  <p className="text-sm sm:text-lg text-gray-700 break-words">{t("contact.location.email1")}</p>
                </div>
              </div>

              {/* Google Maps Embed */}
              <div className="bg-white bg-opacity-20 backdrop-blur-lg rounded-2xl shadow-xl border border-white/30 overflow-hidden h-64 sm:h-96">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1180.0615067250087!2d10.971882794514993!3d35.635133647610054!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1302162ddac844e5%3A0xa6799a3bd4e56d91!2sBedouiElec%20Transformateurs!5e0!3m2!1sen!2stn!4v1738874945903!5m2!1sen!2stn"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="rounded-2xl"
                />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Modal */}
        {isModalOpen && (
          <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="relative bg-white p-8 rounded-2xl shadow-2xl w-full max-w-lg border-t-4 border-green-600 overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-green-600 to-teal-500" />
              <button
                onClick={closeModal}
                className="absolute top-4 right-4 text-gray-600 hover:text-gray-800 transition"
              >
                <FaTimes className="text-2xl animate-spin-slow" />
              </button>
              <h2 className="text-3xl font-extrabold text-green-800 text-center mb-8">
                {activeForm === 'Commercial' ? t("contact.modal.commercial") : t("contact.modal.technical")}
              </h2>
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div className="form-group">
                  <label htmlFor="name" className="block text-gray-800 font-semibold mb-2 flex items-center gap-2">
                    <FaUser className="text-green-600" /> {t("contact.form.name")}
                  </label>
                  <input
                    type="text"
                    id="name"
                    {...register("name", { required: t("contact.form.errors.required") })}
                    placeholder={t("contact.form.name")}
                    className="w-full px-5 py-3 bg-gray-50 border border-gray-300 rounded-lg text-gray-900 focus:ring-2 focus:ring-green-600 focus:outline-none transition-all duration-200 hover:bg-gray-100"
                  />
                  {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>}
                </div>
                <div className="form-group">
                  <label htmlFor="email" className="block text-gray-800 font-semibold mb-2 flex items-center gap-2">
                    <FaEnvelope className="text-green-600" /> {t("contact.form.email")}
                  </label>
                  <input
                    type="email"
                    id="email"
                    {...register("email", {
                      required: t("contact.form.errors.required"),
                      pattern: {
                        value: /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,4}$/,
                        message: t("contact.form.errors.invalidEmail")
                      }
                    })}
                    placeholder={t("contact.form.email")}
                    className="w-full px-5 py-3 bg-gray-50 border border-gray-300 rounded-lg text-gray-900 focus:ring-2 focus:ring-green-600 focus:outline-none transition-all duration-200 hover:bg-gray-100"
                  />
                  {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>}
                </div>
                <div className="form-group">
                  <label htmlFor="message" className="block text-gray-800 font-semibold mb-2 flex items-center gap-2">
                    <FaComment className="text-green-600" /> {t("contact.form.message")}
                  </label>
                  <textarea
                    id="message"
                    {...register("message", { required: t("contact.form.errors.required") })}
                    rows="5"
                    placeholder={t("contact.form.message")}
                    className="w-full px-5 py-3 bg-gray-50 border border-gray-300 rounded-lg text-gray-900 focus:ring-2 focus:ring-green-600 focus:outline-none transition-all duration-200 hover:bg-gray-100"
                  />
                  {errors.message && <p className="text-red-500 text-sm mt-1">{errors.message.message}</p>}
                </div>
                <button
                  type="submit"
                  className={`w-full bg-gradient-to-r from-green-600 to-teal-500 text-white py-3 px-6 rounded-lg text-lg font-semibold transition-all duration-300 hover:from-green-700 hover:to-teal-600 shadow-md hover:shadow-lg ${sending ? 'opacity-50 cursor-not-allowed' : ''}`}
                  disabled={sending}
                >
                  {sending ? (
                    <div className="flex items-center justify-center">
                      <FaSpinner className="animate-spin text-white mr-2" />
                      {t("contact.form.sending")}
                    </div>
                  ) : (
                    t("contact.form.send")
                  )}
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </div>
    </div>
  );
}

export default ContactUs;