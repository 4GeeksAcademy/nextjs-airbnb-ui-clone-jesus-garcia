"use client";

import { useEffect, useState } from "react";
import { getRoomById } from "@/lib/data";
import type { Room } from "@/types";

const LOADING_DELAY_MS = 900;

type LoadedRoom = {
  id: string;
  room: Room | null;
};

export const useRoom = (roomId: string) => {
  const [loaded, setLoaded] = useState<LoadedRoom | null>(null);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setLoaded({ id: roomId, room: getRoomById(roomId) ?? null });
    }, LOADING_DELAY_MS);

    return () => clearTimeout(timeout);
  }, [roomId]);

  if (!loaded || loaded.id !== roomId) {
    return { room: null, isLoading: true };
  }

  return { room: loaded.room, isLoading: false };
};
