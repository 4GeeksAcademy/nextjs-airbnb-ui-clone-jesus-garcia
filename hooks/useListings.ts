"use client";

import { useEffect, useState } from "react";
import { mockRooms } from "@/lib/data";
import type { Room } from "@/types";

const LOADING_DELAY_MS = 1000;

export const useListings = () => {
  const [rooms, setRooms] = useState<Room[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setRooms(mockRooms);
      setIsLoading(false);
    }, LOADING_DELAY_MS);

    return () => clearTimeout(timeout);
  }, []);

  return { rooms, isLoading };
};
