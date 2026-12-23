import Image from "next/image";
import Link from "next/link";
import bannerImg from "../../../../assets/banner.png";

const Bannar = () => {
  return (
    <section className="mx-auto w-full max-w-[1440px] px-5 pt-6 md:px-10 lg:px-14">
      <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#101318] px-6 py-10 sm:px-10 sm:py-12 lg:px-14 lg:py-14">
        {/* Subtle dark radial glow on the right */}
        <div className="pointer-events-none absolute inset-y-0 right-0 w-full bg-[radial-gradient(circle_at_78%_50%,rgba(255,255,255,0.06),transparent_55%)] lg:w-3/5" />

        <div className="relative z-10 grid items-center gap-8 lg:grid-cols-12">
          {/* Left Content */}
          <div className="space-y-5 lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#b7ff00]">
              WORKOUT LIBRARY
            </p>

            <h1 className="max-w-xl text-4xl font-black uppercase leading-[0.98] tracking-tight text-white sm:text-5xl lg:text-[64px]">
              TRAIN WITH INTENT. LOG EVERY SET.
            </h1>

            <p className="max-w-lg text-sm leading-relaxed text-gray-400 sm:text-base">
              FitLog is a dark, no-nonsense gym companion: pick a lift, lock it
              into today&apos;s plan, and watch the week&apos;s work add up.
            </p>

            <div className="pt-2">
              <Link
                href="#workouts"
                className="inline-flex items-center justify-center rounded-md bg-[#b7ff00] px-6 py-3 text-xs font-extrabold uppercase tracking-wider text-black transition hover:bg-[#c8ff33] active:scale-[0.99]"
              >
                BROWSE WORKOUTS
              </Link>
            </div>
          </div>

          {/* Right Image */}
          <div className="flex items-center justify-center lg:col-span-5 lg:justify-end">
            <Image
              src={bannerImg}
              alt="Preacher curl workout machine muscle diagram"
              priority
              className="h-auto w-full max-w-[360px] object-contain sm:max-w-[420px] lg:max-w-[460px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Bannar;
