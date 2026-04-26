import { house_List } from "@/libs/house_List";
import { notFound } from "next/navigation";
import NavBar from "@/Components/layout/NavBar";
import Footer from "@/Components/Home/Footer";
import PropertyDetails from "@/Components/property/PropertyDetails";

interface Props {
  params: Promise<{
    id: string;
  }>;
}

export default async function PropertyPage({ params }: Props) {

  const { id } = await params;

  const house = house_List.find(
    (h) => h.id === Number(id)
  );

  if (!house) return notFound();

  return (
    <>
      <NavBar />
      <PropertyDetails house={house} /><br />
      <Footer />
    </>
  );
}