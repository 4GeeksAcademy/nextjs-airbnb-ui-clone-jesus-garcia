import type { Metadata } from "next";
import { Suspense } from "react";
import { RoomDetail } from "@/components/RoomDetail";
import { RoomDetailSkeleton } from "@/components/RoomDetailSkeleton";
import { getRoomById } from "@/lib/data";

type RoomPageProps = {
  params: Promise<{ id: string }>;
};

export const generateMetadata = async ({
  params,
}: RoomPageProps): Promise<Metadata> => {
  const { id } = await params;
  const room = getRoomById(id);

  return { title: room ? room.title : "Alojamiento no encontrado" };
};

const RoomLoader = async ({ params }: RoomPageProps) => {
  const { id } = await params;

  return <RoomDetail roomId={id} />;
};

const RoomPage = ({ params }: RoomPageProps) => (
  <Suspense fallback={<RoomDetailSkeleton />}>
    <RoomLoader params={params} />
  </Suspense>
);

export default RoomPage;
