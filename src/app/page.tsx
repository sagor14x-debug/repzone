import React from "react";
import Banner from "@/components/shared/home/Banner";

const HomePage = () => {
  return (
    <main className="min-h-screen bg-[#0b0d10] pb-14 text-white">
      <Banner />

      <div className="mx-auto mt-10 max-w-7xl px-6">
        <h2 className="text-2xl font-bold">
          {/* Welcome to FITLOG */}
        </h2>

        <p className="mt-2 text-gray-400">
          {/* Train With Intent. Build Your Strength. */}
        </p>
      </div>
    </main>
  );
};

export default HomePage;
