
"use client";

import { useEffect, useState } from "react";
import ExerciseCard, { IExercise } from "../ExerciseCard";

const Exercises = () => {
  const [exercises, setExercises] = useState<IExercise[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const getExercises = async () => {
      try {
        const res = await fetch("/repzoneData.json");

        if (!res.ok) {
          throw new Error("Failed to fetch exercises");
        }

        const data: IExercise[] = await res.json();

        setExercises(data);
      } catch (err) {
        setError("Failed to load exercises. Please try again.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    getExercises();
  }, []);

  return (
    <section className="min-h-screen bg-[#101116] px-4 py-16 md:px-8 lg:px-12">

      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="mb-10">
          <p className="mb-2 text-xs font-bold uppercase tracking-[4px] text-lime-400">
            Train. Perform. Repeat.
          </p>

          <div className="flex flex-wrap items-end justify-between gap-4">

            <div>
              <h2 className="text-3xl font-black uppercase tracking-wide text-white md:text-4xl">
                The <span className="text-lime-400">Library</span>
              </h2>

              <p className="mt-2 text-sm text-gray-400">
                Discover exercises and build your perfect training routine.
              </p>
            </div>

            {!loading && !error && (
              <p className="text-sm font-semibold text-gray-400">
                <span className="text-lime-400">
                  {exercises.length}
                </span>{" "}
                Exercises Available
              </p>
            )}

          </div>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="flex min-h-60 items-center justify-center">
            <span className="loading loading-spinner loading-lg text-lime-400" />
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="rounded-xl border border-red-500/20 bg-red-500/10 p-6 text-center text-sm text-red-400">
            {error}
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && exercises.length === 0 && (
          <div className="py-20 text-center text-gray-400">
            No exercises found.
          </div>
        )}

        {/* Exercise Cards */}
        {!loading && !error && exercises.length > 0 && (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">

            {exercises.map((exercise) => (
              <ExerciseCard
                key={exercise.id}
                exercise={exercise}
              />
            ))}

          </div>
        )}

      </div>
    </section>
  );
};

export default Exercises;
