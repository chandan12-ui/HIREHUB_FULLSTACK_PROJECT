import React from "react";
import Navbar from "./shared/Navbar";
import HeroSection from "./HeroSection";
import LatestJob from "./LatestJob";
import Footer from "./Footer";
import useGetAllJobs from "@/hooks/useGetAllJobs";

const Home = () => {
  useGetAllJobs();

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <LatestJob />
      </main>
      <Footer />
    </div>
  );
};

export default Home;