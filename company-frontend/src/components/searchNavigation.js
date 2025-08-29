import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import ReactDOM from "react-dom";
import { useTranslation } from "react-i18next";
import { FaSearch, FaExclamationTriangle, FaTimes } from "react-icons/fa";
import Navigation from "../constants/navigation";

const normalizeText = (text) =>
  text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

const advancedFilter = (query, pages) => {
  if (!query) return [];
  const normalizedQuery = normalizeText(query);

  return pages.filter((page) => {
    const normalizedTitle = normalizeText(page.title);
    if (normalizedTitle.includes(normalizedQuery)) return true;

    const synonymMap = {
      offre: ["offres", "services", "prestation"],
      aide: ["support", "assistance"],
      contact: ["email", "adresse"],
      électricité: ["elec", "courant"],
    };

    for (const [key, synonyms] of Object.entries(synonymMap)) {
      if (
        normalizedQuery.includes(key) ||
        synonyms.some((s) => normalizedQuery.includes(s))
      ) {
        return true;
      }
    }

    return false;
  });
};

const NavbarWithSearch = ({ isMobile, onOpenModal, onCloseModal, showModal }) => {
  const { t } = useTranslation();
  const [searchQuery, setSearchQuery] = useState("");
  const searchRef = useRef(null);
  const inputRef = useRef(null);
  const pages = Navigation();
  const filteredResults = advancedFilter(searchQuery, pages);
  const navigate = useNavigate();

  useEffect(() => {
    function handleClickOutside(event) {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        // Don't close the modal when clicking outside
        if (isMobile && showModal) {
          inputRef.current.focus(); // Keep the input active
        }
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [onCloseModal, showModal, isMobile]);

  const handleRedirect = (url) => {
    setSearchQuery("");
    onCloseModal();

    if (url.startsWith("#")) {
      const targetSection = document.querySelector(url);
      if (targetSection) {
        targetSection.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      navigate(url);
    }
  };

  const [viewportHeight, setViewportHeight] = useState(window.innerHeight);

  useEffect(() => {
    const handleResize = () => {
      setViewportHeight(window.innerHeight);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div className="w-full flex flex-col items-center px-4 py-2 relative" ref={searchRef}>
      <div className="relative w-full max-w-3xl flex items-center">
        <input
          type="text"
          ref={inputRef}
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder={t("searchPlaceholder")}
          className="w-full p-3 pl-12 text-lg text-black bg-white rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-yellow-400 shadow-md"
          onFocus={() => isMobile && onOpenModal()}
        />
        <FaSearch className="absolute left-4 text-xl text-gray-600" />
      </div>

      {!isMobile && searchQuery && (
        <div className="absolute top-full mt-2 bg-white shadow-lg rounded-lg w-full z-50 border border-gray-200 max-h-60 overflow-y-auto sm:max-w-xs md:max-w-3xl">
          <ul className="divide-y divide-gray-200">
            {filteredResults.length > 0 ? (
              filteredResults.map((item) => (
                <li
                  key={item.id}
                  onClick={() => handleRedirect(item.url)}
                  className="flex items-center p-4 cursor-pointer hover:bg-yellow-100 transition-all duration-200 text-gray-900"
                >
                  <span className="mr-3 text-2xl">{item.icon}</span>
                  <span className="text-lg">{item.title}</span>
                </li>
              ))
            ) : (
              <li className="flex items-center justify-center p-4 text-gray-500">
                <FaExclamationTriangle className="mr-2 text-red-500" />
                {t("noResultsFound")}
              </li>
            )}
          </ul>
        </div>
      )}

      {isMobile && showModal &&
        ReactDOM.createPortal(
          <>
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
              <div
                className="bg-white rounded-lg w-full max-w-xs sm:max-w-3xl max-h-60 overflow-y-auto p-4 relative"
                style={{
                  maxHeight: `${viewportHeight * 0.6}px`,
                  marginBottom: "20px",
                  position: "absolute",
                  bottom: "20px", // Keep above keyboard
                }}
              >
                <div className="flex justify-between items-center mb-4 sticky top-0 bg-white z-10">
                  <h3 className="text-lg font-semibold">{t("search")}</h3>
                  <button onClick={onCloseModal} className="text-gray-600 text-xl">
                    <FaTimes />
                  </button>
                </div>

                <input
                  type="text"
                  ref={inputRef}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t("searchPlaceholder")}
                  className="w-full p-3 pl-12 text-lg text-black bg-gray-100 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-yellow-400 shadow-md"
                  autoFocus
                />

                <ul className="divide-y divide-gray-200 mt-2">
                  {filteredResults.length > 0 ? (
                    filteredResults.map((item) => (
                      <li
                        key={item.id}
                        onClick={() => handleRedirect(item.url)}
                        className="flex items-center p-4 cursor-pointer hover:bg-yellow-100 transition-all duration-200 text-gray-900"
                      >
                        <span className="mr-3 text-2xl">{item.icon}</span>
                        <span className="text-lg">{item.title}</span>
                      </li>
                    ))
                  ) : (
                    <li className="flex items-center justify-center p-4 text-gray-500">
                      <FaExclamationTriangle className="mr-2 text-red-500" />
                      {t("noResultsFound")}
                    </li>
                  )}
                </ul>
              </div>
            </div>
          </>,
          document.body
        )}
    </div>
  );
};

export default NavbarWithSearch;
