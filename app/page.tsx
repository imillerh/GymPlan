"use client";

import { useState } from "react";
import { workoutDays } from "@/lib/program-data";
import Dashboard from "@/components/dashboard";
import WorkoutDayView from "@/components/workout-day";
import RestTimer from "@/components/rest-timer";

export default function Home() {
  const [activeDayId, setActiveDayId] = useState<string | null>(null);

  const activeDay = activeDayId
    ? workoutDays.find((d) => d.id === activeDayId) || null
    : null;

  return (
    <main className="max-w-lg mx-auto min-h-screen relative">
      {activeDay ? (
        <WorkoutDayView day={activeDay} onBack={() => setActiveDayId(null)} />
      ) : (
        <Dashboard onSelectDay={setActiveDayId} />
      )}
      <RestTimer />
    </main>
  );
}
