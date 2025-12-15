import "../styles/globals.css"; 
import type { AppProps } from "next/app";
import { useRouter } from "next/router";
import { useState, useEffect } from "react";
import Head from "next/head";

// Import Components
import Header from "../components/Header";
import Footer from "../components/Footer";
import Preloader from "../components/Preloader"; // Import Preloader here

export default function App({ Component, pageProps }: AppProps) {
  const router = useRouter();
  
  // --- PRELOADER STATE ---
  const [showPreloader, setShowPreloader] = useState(false);
  const [isCheckingSession, setIsCheckingSession] = useState(true);

  useEffect(() => {
    // Only run preloader logic on the homepage ('/')
    if (router.pathname === "/") {
      const hasSeenIntro = sessionStorage.getItem("hasSeenIntro");
      if (!hasSeenIntro) {
        setShowPreloader(true);
      }
    }
    setIsCheckingSession(false);
  }, [router.pathname]);

  const handlePreloaderFinish = () => {
    sessionStorage.setItem("hasSeenIntro", "true");
    setShowPreloader(false);
  };

  // Prevent flash while checking session
  if (isCheckingSession) return <div className="min-h-screen bg-black" />;

  // --- LOGIC: IF PRELOADER IS ACTIVE, SHOW ONLY PRELOADER ---
  if (showPreloader) {
    return <Preloader onFinish={handlePreloaderFinish} />;
  }

  // --- STANDARD LAYOUT LOGIC ---
  const transparentHeaderPages = ["/", "/gifting", "/story", "/about"];
  const isTransparent = transparentHeaderPages.includes(router.pathname);

  return (
    <>
      <Head>
        <title>Nutri Tribe</title>
        <meta name="description" content="Gifts and Snacks" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      {/* Persistent Header */}
      <Header isHomePage={isTransparent} />

      {/* Animated Page Content */}
      <div key={router.asPath} className="animate-fadeInUp min-h-screen">
         <Component {...pageProps} />
      </div>

      {/* Persistent Footer */}
      <Footer />
    </>
  );
}