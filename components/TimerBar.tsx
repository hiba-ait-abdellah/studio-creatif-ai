"use client";

import { useEffect } from "react";
import { useStudioStore } from "../store/useStudioStore";

export default function TimerBar() {
  const { timeLeft, isTimerRunning, tickTimer } = useStudioStore();

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isTimerRunning && timeLeft > 0) {
      interval = setInterval(() => {
        tickTimer();
      }, 1000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isTimerRunning, timeLeft, tickTimer]);

  const percentage = (timeLeft / 180) * 100;

  return (
    <div className="w-full h-1 bg-neutral-200 dark:bg-neutral-800 relative">
      <div
        className="h-full bg-primary-500 shadow-[0_0_10px_#F97316] transition-all duration-1000 ease-linear"
        style={{ width: `${percentage}%` }}
      />
    </div>
  );
}
