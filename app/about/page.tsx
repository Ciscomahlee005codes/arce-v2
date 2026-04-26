import AboutPage from "@/Components/About/AboutPage";
import CustomerServiceButton from "@/Components/CustomerService/CustomerServiceButton";
import Footer from "@/Components/Home/Footer";
import NavBar from "@/Components/layout/NavBar";

export default function About() {
  return (
    <>
    <NavBar />
    <AboutPage /> 
    <CustomerServiceButton />
      <Footer />
    </>
  )
}