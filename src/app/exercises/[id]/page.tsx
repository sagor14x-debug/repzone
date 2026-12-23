
"use client";

import React, { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import type { IExercise } from "@/components/shared/ExerciseCard";
import Link from "next/link";
import Image from "next/image";

// Read LocalStorage Safely
const readStorageArray = (key: string): IExercise[] => {
  try {
    const raw = localStorage.getItem(key);
    const parsed = raw ? JSON.parse(raw) : [];

    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

const ExerciseDetails = () => {
  const params = useParams<{ id: string }>();
  const id = params.id;

  const [exercise, setExercise] = useState<IExercise | null>(null);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Fetch Exercise Data
  useEffect(() => {
    const controller = new AbortController();
    let active = true;

    const getExercise = async () => {
      try {
        setLoading(true);
        setErrorMsg(null);

        const res = await fetch("/repzoneData.json", {
          signal: controller.signal,
          cache: "no-store",
        });

        if (!res.ok) {
          throw new Error("Failed to fetch exercises");
        }

        const data: IExercise[] = await res.json();

        const selectedExercise =
          data.find((item) => String(item.id) === String(id)) || null;

        if (active) {
          setExercise(selectedExercise);
        }
      } catch (error) {
        if ((error as Error).name === "AbortError") return;

        console.error(error);

        if (active) {
          setErrorMsg("Could not load exercise details.");
          setExercise(null);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    getExercise();

    return () => {
      active = false;
      controller.abort();
    };
  }, [id]);

  // Add To Today's Plan
  const handleAddPlan = () => {
    if (!exercise) return;

    try {
      const existingPlan = readStorageArray("repzone-plan");

      const alreadyAdded = existingPlan.some(
        (item) => String(item.id) === String(exercise.id)
      );

      if (alreadyAdded) {
        alert("Already added to your plan!");
        return;
      }

      localStorage.setItem(
        "repzone-plan",
        JSON.stringify([...existingPlan, exercise])
      );

      alert("Exercise added to your plan!");
    } catch (error) {
      console.error(error);
      alert("Could not update your plan.");
    }
  };

  // Save For Later
  const handleSave = () => {
    if (!exercise) return;

    try {
      const savedExercises = readStorageArray("repzone-saved");

      const alreadySaved = savedExercises.some(
        (item) => String(item.id) === String(exercise.id)
      );

      if (alreadySaved) {
        alert("Already saved!");
        return;
      }

      localStorage.setItem(
        "repzone-saved",
        JSON.stringify([...savedExercises, exercise])
      );

      alert("Exercise saved successfully!");
    } catch (error) {
      console.error(error);
      alert("Could not save exercise.");
    }
  };

  // Loading State
  if (loading) {
    return (
      <div className="min-h-screen bg-[#0d0f13] flex items-center justify-center">
        <span className="loading loading-spinner loading-lg text-lime-400" />
      </div>
    );
  }

  // Not Found State
  if (!exercise) {
    return (
      <div className="min-h-screen bg-[#0d0f13] flex flex-col items-center justify-center text-white gap-4 px-4">

        <h2 className="text-3xl font-bold text-center">
          {errorMsg || "Exercise Not Found!"}
        </h2>

        <Link
          href="/"
          className="bg-lime-400 hover:bg-lime-300 text-black px-6 py-3 rounded-xl font-bold transition"
        >
          Back to Workouts
        </Link>

      </div>
    );
  }

  // Exercise Statistics
  const stats = [
    { label: "EQUIPMENT", value: exercise.equipment ?? "-" },
    { label: "DIFFICULTY", value: exercise.difficulty ?? "-" },
    { label: "SETS", value: exercise.sets ?? "-" },
    { label: "REPS", value: exercise.reps ?? "-" },
    {
      label: "DURATION",
      value: exercise.duration != null
        ? `${exercise.duration} min`
        : "-",
    },
    {
      label: "CALORIES",
      value: exercise.caloriesBurned != null
        ? `${exercise.caloriesBurned} kcal`
        : "-",
    },
    {
      label: "RATING",
      value: exercise.rating != null
        ? `★ ${exercise.rating}`
        : "-",
    },
  ];

  return (
    <main className="min-h-screen bg-[#0d0f13] text-white px-4 md:px-8 py-10">

      <div className="max-w-7xl mx-auto">

        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-gray-500 mb-8">

          <Link
            href="/"
            className="hover:text-lime-400 transition"
          >
            Workouts
          </Link>

          <span>/</span>

          <span className="text-lime-400">
            Details Page
          </span>

        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 items-start">

          {/* Exercise Image */}
          <div className="relative w-full h-[350px] md:h-[500px] overflow-hidden rounded-2xl bg-[#171a21]">

            <Image
              src={exercise.image}
              alt={exercise.name}
              width={740}
              height={740}
              unoptimized
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="w-full h-full object-cover"
            />

          </div>

          {/* Exercise Information */}
          <div className="space-y-6">

            {/* Title & Description */}
            <div>

              <h1 className="text-3xl md:text-4xl font-extrabold uppercase tracking-tight">
                {exercise.name}
              </h1>

              <p className="text-gray-400 mt-3 leading-7">
                {exercise.description}
              </p>

              {/* Muscle Groups */}
              <div className="flex flex-wrap gap-2 mt-4">

                {exercise.muscleGroups?.map((muscle, index) => (

                  <span
                    key={`${muscle}-${index}`}
                    className="bg-lime-400 text-black text-xs font-bold px-4 py-2 rounded-full"
                  >
                    {muscle}
                  </span>

                ))}

              </div>

            </div>

            {/* Exercise Stats */}
            <div className="bg-[#171a21] border border-white/5 rounded-2xl overflow-hidden">

              {stats.map((item) => (

                <div
                  key={item.label}
                  className="flex items-center justify-between px-5 py-4 border-b border-white/5 last:border-none"
                >

                  <span className="text-gray-400 text-xs font-semibold tracking-wider">
                    {item.label}
                  </span>

                  <span className="text-sm font-medium text-gray-200">
                    {item.value}
                  </span>

                </div>

              ))}

            </div>

            {/* Instructions */}
            <div>

              <h2 className="text-lg font-bold uppercase mb-4">
                Instructions
              </h2>

              <ol className="space-y-3">

                {exercise.instructions?.map((instruction, index) => (

                  <li
                    key={index}
                    className="flex gap-3 text-sm text-gray-400 leading-6"
                  >

                    <span className="text-lime-400 font-bold">
                      {index + 1}.
                    </span>

                    <span>{instruction}</span>

                  </li>

                ))}

              </ol>

            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-3 pt-2">

              <button
                type="button"
                onClick={handleAddPlan}
                className="bg-lime-400 hover:bg-lime-300 text-black font-bold px-5 py-3 rounded-xl text-sm transition duration-300"
              >
                + Add to today's plan
              </button>

              <button
                type="button"
                onClick={handleSave}
                className="border border-white/20 hover:border-lime-400 hover:text-lime-400 text-white font-semibold px-5 py-3 rounded-xl text-sm transition duration-300"
              >
                ♡ Save for later
              </button>

            </div>

          </div>

        </div>

      </div>

    </main>
  );
};

export default ExerciseDetails;
