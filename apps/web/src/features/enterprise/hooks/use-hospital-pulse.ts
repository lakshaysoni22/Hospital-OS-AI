"use client";

import { useQuery } from "@tanstack/react-query";

import { commandSignals, notifications, occupancyTrend, timeline } from "../data/mock-data";

export function useHospitalPulse() {
  return useQuery({
    queryFn: async () => {
      await new Promise((resolve) => window.setTimeout(resolve, 420));

      return {
        commandSignals,
        notifications,
        occupancyTrend,
        timeline,
        updatedAt: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit"
        })
      };
    },
    queryKey: ["hospital-pulse"],
    refetchInterval: 45_000
  });
}
