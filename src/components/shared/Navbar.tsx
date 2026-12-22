"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import logoImg from "../../../assets/logo.png";

const Navbar = () => {
  const pathname = usePathname();

  const isWorkoutActive = pathname === "/";
  const isPlanActive = pathname === "/my-plan";

  const planCount = 0;
  const savedCount = 0;

  return (
    <header className="w-full border-b border-white/10 bg-[#0b0d10]">
      <nav className="relative mx-auto flex h-[72px] max-w-[1440px] items-center justify-between px-5 md:px-10 lg:px-14">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <Image
            src={logoImg}
            alt="FitLog Logo"
            width={30}
            height={30}
            className="h-[30px] w-[30px] object-contain"
            priority
          />

          <span className="text-xl font-extrabold tracking-wide text-white">
            FITLOG
          </span>
        </Link>

        {/* Navigation */}
        <div className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-2 sm:flex">
          <Link
            href="/"
            className={`rounded-full px-4 py-2 text-sm font-medium transition ${
              isWorkoutActive
                ? "bg-[#b7ff00]/10 text-[#b7ff00]"
                : "text-gray-400 hover:text-white"
            }`}
          >
            Workouts
          </Link>

          <Link
            href="/my-plan"
            className={`rounded-full px-4 py-2 text-sm font-medium transition ${
              isPlanActive
                ? "bg-[#b7ff00]/10 text-[#b7ff00]"
                : "text-gray-400 hover:text-white"
            }`}
          >
            My Plan
          </Link>
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-3 md:gap-7">
          <Link
            href="/my-plan"
            className="flex items-center gap-2 text-sm text-gray-300 hover:text-white"
          >
            <span>Plan</span>
            <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-[#b7ff00] px-1 text-[11px] font-bold text-black">
              {planCount}
            </span>
          </Link>

          <Link
            href="/saved"
            className="flex items-center gap-2 text-sm text-gray-400 hover:text-white"
          >
            <span>Saved</span>
            <span className="flex h-5 min-w-5 items-center justify-center rounded-full border border-white/20 px-1 text-[11px]">
              {savedCount}
            </span>
          </Link>
        </div>

      </nav>
    </header>
  );
};

export default Navbar;
