import AboutPage from "@/Components/About/AboutPage";
import ContactUs from "@/Components/Contact/ContactUs";
import CustomerServiceButton from "@/Components/CustomerService/CustomerServiceButton";
import Footer from "@/Components/Home/Footer";
import NavBar from "@/Components/layout/NavBar";

export default function Contact() {
  return (
    <>
    <NavBar />
    <ContactUs />
    <CustomerServiceButton />
      <Footer />
    </>
  )
}