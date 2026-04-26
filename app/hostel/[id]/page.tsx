import { hostel_List } from "@/libs/house_List";
import { notFound } from "next/navigation";
import NavBar from "@/Components/layout/NavBar";
import Footer from "@/Components/Home/Footer";
import PropertyDetails from "@/Components/Property/PropertyDetails";

interface Props {
  params: Promise<{
    id: string;
  }>;
}

export default async function HostelPage({ params }: Props) {

  const { id } = await params;

  const hostel = hostel_List.find(
    (h) => h.id === Number(id)
  );

  if (!hostel) return notFound();

  return (
    <>
      <NavBar />
      <PropertyDetails house={hostel} />
      <Footer />
    </>
  );
}