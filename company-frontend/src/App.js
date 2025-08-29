import React, { useEffect, useState, lazy, Suspense, useCallback } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Helmet, HelmetProvider } from "react-helmet-async";
import "react-medium-image-zoom/dist/styles.css";
import "./i18n/i18n";
import "./App.css";
import { useLoading } from "./components/LoadingContext";
import LoadingScreen from "./components/LoadingScreen";
import Layout from "./components/Layout";
import ChatBot from "./components/chatbot";
import { Cimage1, Cimage2, Cimage3 } from "./constants/constants"; // Import images for preloading
import { SpeedInsights } from "@vercel/speed-insights/react"
const Home = lazy(() => import("./pages/Home"));
const About = lazy(() => import("./pages/About"));
const ContactUs = lazy(() => import("./pages/ContactUs"));
const NotFound = lazy(() => import("./error/404"));
const Works = lazy(() => import("./pages/works"));

// Utility to preload images with caching
const imageCache = new Set();
const preloadImages = (imageUrls) => {
  return Promise.all(
    imageUrls.map((url) => {
      if (imageCache.has(url)) return Promise.resolve(url); // Skip cached images
      return new Promise((resolve, reject) => {
        const img = new Image();
        img.src = url;
        img.onload = () => {
          imageCache.add(url);
          resolve(url);
        };
        img.onerror = () => {
          console.warn(`Failed to load image: ${url}`);
          resolve(url); // Proceed to avoid blocking
        };
      });
    })
  );
};

function App() {
  const { t, ready } = useTranslation();
  const { isLoading, setIsLoading } = useLoading();
  const location = useLocation();
  const [initialLoad, setInitialLoad] = useState(true);
  const [imagesLoaded, setImagesLoaded] = useState(false);

  // Define images to preload per route
  const routeImages = {
    "/": [Cimage1, Cimage2, Cimage3], // Home page images
    "/about": [], // Add About page images if any
    "/works": [], // Add Works page images if any
    "/contact": [], // Add Contact page images if any
  };

  // Preload images based on current route
  useEffect(() => {
    const imagesToLoad = routeImages[location.pathname] || [];
    if (imagesToLoad.length > 0) {
      setImagesLoaded(false);
      preloadImages(imagesToLoad)
        .then(() => setImagesLoaded(true))
        .catch(() => setImagesLoaded(true)); // Proceed even if errors occur
    } else {
      setImagesLoaded(true); // No images to preload
    }
  }, [location.pathname]);

  // Control loading screen with timeout to prevent infinite loading
  useEffect(() => {
    const timeout = setTimeout(() => {
      if (ready && imagesLoaded && initialLoad) {
        setIsLoading(false);
        setInitialLoad(false);
      }
    }, 5000); // 5-second fallback
    return () => clearTimeout(timeout);
  }, [ready, imagesLoaded, initialLoad, setIsLoading]);

  // Handle hash scrolling on route change
  const scrollToHash = useCallback(() => {
    if (location.hash) {
      setTimeout(() => {
        const target = document.querySelector(location.hash);
        if (target) {
          target.scrollIntoView({ behavior: "smooth" });
        }
      }, 300);
    }
  }, [location.hash]);

  useEffect(() => {
    scrollToHash();
  }, [location, scrollToHash]);
  if (!ready) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <LoadingScreen />
      </div>
    );
  }


  const baseUrl = "https://www.bedouielectransformateur.com";

  return (
    <HelmetProvider>
      <div className="App">
        <Suspense
          fallback={
            <div className="min-h-screen flex items-center justify-center bg-gray-100" aria-live="polite" aria-busy="true">
              <LoadingScreen />
            </div>
          }
        >
          {isLoading && initialLoad ? (
            <div className="fixed inset-0 bg-gray-100 z-50" aria-live="polite" aria-busy="true">
              <LoadingScreen />
            </div>
          ) : (
            <main>
              <SpeedInsights/>
              <Layout>
                <Routes>
                  <Route
                    path="/"
                    element={
                      <>
                        <Helmet>
                          <title>{t("Home - Bedoui Elec")}</title>
                          <meta name="description" content={t("Welcome to Bedoui Elec, your trusted electrical services provider.")} />
                          <meta property="og:title" content={t("Home - Bedoui Elec")} />
                          <meta property="og:description" content={t("Welcome to Bedoui Elec, your trusted electrical services provider.")} />
                          <meta property="og:image" content={`${baseUrl}/og-image.jpg`} />
                          <meta property="og:url" content={`${baseUrl}/`} />
                          <meta name="twitter:card" content="summary_large_image" />
                          <link rel="canonical" href={`${baseUrl}/`} />
                          <link rel="alternate" hreflang="en" href={`${baseUrl}/en/`} />
                          <link rel="alternate" hreflang="fr" href={`${baseUrl}/fr/`} />
                          <script type="application/ld+json">
                            {JSON.stringify({
                              "@context": "https://schema.org",
                              "@type": "Organization",
                              "name": "Bedoui Elec Transformateur",
                              "url": baseUrl,
                            })}
                          </script>
                        </Helmet>
                        <Home />
                      </>
                    }
                  />
                  <Route
                    path="/about"
                    element={
                      <>
                        <Helmet>
                          <title>{t("About Us - Bedoui Elec")}</title>
                          <meta name="description" content={t("Learn about Bedoui Elec’s mission and expertise in electrical services.")} />
                          <meta property="og:title" content={t("About Us - Bedoui Elec")} />
                          <meta property="og:description" content={t("Learn about Bedoui Elec’s mission and expertise in electrical services.")} />
                          <meta property="og:image" content={`${baseUrl}/og-image.jpg`} />
                          <meta property="og:url" content={`${baseUrl}/about`} />
                          <meta name="twitter:card" content="summary_large_image" />
                          <link rel="canonical" href={`${baseUrl}/about`} />
                          <link rel="alternate" hreflang="en" href={`${baseUrl}/en/about`} />
                          <link rel="alternate" hreflang="fr" href={`${baseUrl}/fr/about`} />
                        </Helmet>
                        <About />
                      </>
                    }
                  />
                  <Route
                    path="/works"
                    element={
                      <>
                        <Helmet>
                          <title>{t("Works - Bedoui Elec")}</title>
                          <meta name="description" content={t("Explore our portfolio of electrical projects at Bedoui Elec.")} />
                          <meta property="og:title" content={t("Works - Bedoui Elec")} />
                          <meta property="og:description" content={t("Explore our portfolio of electrical projects at Bedoui Elec.")} />
                          <meta property="og:image" content={`${baseUrl}/og-image.jpg`} />
                          <meta property="og:url" content={`${baseUrl}/works`} />
                          <meta name="twitter:card" content="summary_large_image" />
                          <link rel="canonical" href={`${baseUrl}/works`} />
                          <link rel="alternate" hreflang="en" href={`${baseUrl}/en/works`} />
                          <link rel="alternate" hreflang="fr" href={`${baseUrl}/fr/works`} />
                        </Helmet>
                        <Works />
                      </>
                    }
                  />
                  <Route
                    path="/contact"
                    element={
                      <>
                        <Helmet>
                          <title>{t("Contact Us - Bedoui Elec")}</title>
                          <meta name="description" content={t("Get in touch with Bedoui Elec for your electrical needs.")} />
                          <meta property="og:title" content={t("Contact Us - Bedoui Elec")} />
                          <meta property="og:description" content={t("Get in touch with Bedoui Elec for your electrical needs.")} />
                          <meta property="og:image" content={`${baseUrl}/og-image.jpg`} />
                          <meta property="og:url" content={`${baseUrl}/contact`} />
                          <meta name="twitter:card" content="summary_large_image" />
                          <link rel="canonical" href={`${baseUrl}/contact`} />
                          <link rel="alternate" hreflang="en" href={`${baseUrl}/en/contact`} />
                          <link rel="alternate" hreflang="fr" href={`${baseUrl}/fr/contact`} />
                        </Helmet>
                        <ContactUs />
                      </>
                    }
                  />
                  <Route
                    path="*"
                    element={
                      <>
                        <Helmet>
                          <title>{t("404 Not Found - Bedoui Elec")}</title>
                          <meta name="description" content={t("Page not found on Bedoui Elec.")} />
                          <meta name="robots" content="noindex" />
                        </Helmet>
                        <NotFound />
                      </>
                    }
                  />
                </Routes>
              </Layout>
            </main>
          )}
          <footer className="bg-green-800 text-white py-4">
            <div className="container mx-auto text-center">
              <p className="text-sm font-bold font-sans">
                © 2025 Bedoui Elec. {t("All rights reserved.")}
              </p>
            </div>
          </footer>
          
          { <ChatBot /> }
        </Suspense>
      </div>
    </HelmetProvider>
  );
}

export default App;