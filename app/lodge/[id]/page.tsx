import { lodge_List } from "@/libs/house_List";
import { notFound } from "next/navigation";
import NavBar from "@/Components/layout/NavBar";
import Footer from "@/Components/Home/Footer";
import PropertyDetails from "@/Components/Property/PropertyDetails";

interface Props {
  params: Promise<{
    id: string;
  }>;
}

export default async function LodgePage({ params }: Props) {

  const { id } = await params;

  const lodge = lodge_List.find(
    (l) => l.id === Number(id)
  );

  if (!lodge) return notFound();

  return (
    <>
      <NavBar />
      <PropertyDetails house={lodge} />
      <Footer />
    </>
  );
}