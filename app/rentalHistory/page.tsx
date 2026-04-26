  import CustomerServiceButton from "@/Components/CustomerService/CustomerServiceButton";
import Footer from "@/Components/Home/Footer";
import NavBar from "@/Components/layout/NavBar";
import RentalHistory from "@/Components/RentalHistory/RentalHistory";

export default function RentalHistoryPage() {
  return (
    <>
    <NavBar />
    <RentalHistory />
    <CustomerServiceButton />
      <Footer />
    </>
  )
}