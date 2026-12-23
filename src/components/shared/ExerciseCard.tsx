
import Image from "next/image";
import Link from "next/link";

export interface IExercise {
  id: number;
  name: string;
  image: string;
  muscleGroups: string[];
  equipment: string;
  difficulty: string;
  duration: number;
  caloriesBurned: number;
  sets: number;
  reps: string;
  rating: number;
  description: string;
  instructions: string[];
}

interface ExerciseCardProps {
  exercise: IExercise;
}

const ExerciseCard = ({ exercise }: ExerciseCardProps) => {
  return (
    <div className="group overflow-hidden rounded-xl border border-white/10 bg-[#17191f] transition-all duration-300 hover:-translate-y-1 hover:border-lime-400/50 hover:shadow-xl hover:shadow-lime-400/5">

      {/* Exercise Image */}
      <div className="relative h-48 overflow-hidden">
        <Image
          src={exercise.image}
          alt={exercise.name}
          fill
          unoptimized
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-110"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
      </div>

      {/* Card Content */}
      <div className="p-4">

        {/* Muscle Groups */}
        <div className="mb-3 flex flex-wrap gap-2">
          {exercise.muscleGroups.map((muscle) => (
            <span
              key={muscle}
              className="rounded-md bg-lime-400 px-2 py-1 text-[10px] font-extrabold uppercase tracking-wide text-black"
            >
              {muscle}
            </span>
          ))}
        </div>

        {/* Exercise Name */}
        <h3 className="text-base font-extrabold uppercase tracking-wide text-white transition-colors group-hover:text-lime-400">
          {exercise.name}
        </h3>

        {/* Description */}
        <p className="mt-2 line-clamp-2 min-h-10 text-xs leading-5 text-gray-400">
          {exercise.description}
        </p>

        <div className="my-4 border-t border-white/10" />

        {/* Workout Stats */}
        <div className="grid grid-cols-3 gap-2">

          <div>
            <p className="text-[10px] uppercase tracking-wide text-gray-500">
              Duration
            </p>
            <p className="mt-1 text-xs font-bold text-gray-200">
              {exercise.duration} min
            </p>
          </div>

          <div>
            <p className="text-[10px] uppercase tracking-wide text-gray-500">
              Calories
            </p>
            <p className="mt-1 text-xs font-bold text-gray-200">
              {exercise.caloriesBurned} kcal
            </p>
          </div>

          <div>
            <p className="text-[10px] uppercase tracking-wide text-gray-500">
              Rating
            </p>
            <p className="mt-1 text-xs font-bold text-yellow-400">
              ★ {exercise.rating}
            </p>
          </div>

        </div>

        {/* Bottom Information */}
        <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3">

          <div>
            <p className="text-[10px] text-gray-500">
              Sets / Reps
            </p>
            <p className="mt-1 text-xs font-bold text-white">
              {exercise.sets} Sets × {exercise.reps}
            </p>
          </div>

          <span className="rounded-full border border-lime-400/30 bg-lime-400/10 px-3 py-1 text-[10px] font-bold uppercase text-lime-400">
            {exercise.difficulty}
          </span>

        </div>

        {/* Details Button */}
        <Link
          href={`/exercises/${exercise.id}`}
          className="mt-5 block w-full rounded-lg bg-lime-400 py-3 text-center text-sm font-extrabold text-black transition hover:bg-lime-300"
        >
          View Details →
        </Link>

      </div>
    </div>
  );
};

export default ExerciseCard;
