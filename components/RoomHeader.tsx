import { formatRoomSpecs } from "@/lib/format";
import type { Room } from "@/types";

type RoomHeaderProps = {
  room: Room;
};

export const RoomHeader = ({ room }: RoomHeaderProps) => (
  <header className="border-b border-line pb-5 pt-6">
    <h1 className="text-2xl font-semibold leading-tight text-ink">{room.title}</h1>
    <p className="mt-2 text-sm text-muted">
      {room.roomType} en {room.location}
    </p>
    <p className="mt-3 text-sm text-ink">{formatRoomSpecs(room)}</p>
  </header>
);
