import { sharedRoom_List } from "@/libs/house_List";
import { notFound } from "next/navigation";
import NavBar from "@/Components/layout/NavBar";
import Footer from "@/Components/Home/Footer";
import PropertyDetails from "@/Components/property/PropertyDetails";

interface Props {
  params: Promise<{
    id: string;
  }>;
}

export default async function SharedRoomPage({ params }: Props) {

  const { id } = await params;

  const room = sharedRoom_List.find(
    (r) => r.id === Number(id)
  );

  if (!room) return notFound();

  return (
    <>
      <NavBar />
      <PropertyDetails house={room} />
      <Footer />
    </>
  );
}