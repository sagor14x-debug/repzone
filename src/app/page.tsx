import React from "react";
import Banner from "@/components/shared/home/Banner";
import Exercises from "@/components/shared/home/Exercises";

const HomePage = () => {
  return (
    <main className="min-h-screen bg-[#0b0d10] pb-14 text-white">
      <Banner />

      <Exercises />
    </main>
  );
};

export default HomePage;
