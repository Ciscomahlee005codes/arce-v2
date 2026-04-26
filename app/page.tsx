import CustomerServiceButton from "@/Components/CustomerService/CustomerServiceButton";
import AvailableHouses from "@/Components/Home/AvailableHouses";
import FAQAccordion from "@/Components/Home/FAQAccordion";
import Footer from "@/Components/Home/Footer";
import Hero from "@/Components/Home/Hero";
import Lodges from "@/Components/Home/Lodges";
import Objectives from "@/Components/Home/Objectives";
import SearchBar from "@/Components/Home/SearchBar";
import Testimonials from "@/Components/Home/Testimonials";
import NavBar from "@/Components/layout/NavBar";
import Image from "next/image";

const tenantFAQs = [
  {
    question: "How do I apply for a house?",
    answer: "You can browse available listings and click 'View Details' to start the application process."
  },
  {
    question: "What payment methods are accepted?",
    answer: "We accept bank transfers, mobile payments, and sometimes cash on delivery depending on the landlord."
  },
  {
    question: "Can I request a shared room?",
    answer: "Yes, simply filter by 'Shared Rooms' and check the listings."
  }
];

const landlordFAQs = [
  {
    question: "How do I list my property?",
    answer: "Sign up as a landlord, then click 'Add Property' and fill in the required details."
  },
  {
    question: "Is there a commission fee?",
    answer: "Yes, we charge a small service fee for each successful tenant match."
  },
  {
    question: "Can I manage multiple properties?",
    answer: "Absolutely, our dashboard allows you to manage all your listings in one place."
  }
];


export default function Home() {
  return (
    <>
    <NavBar />
    <SearchBar />
    <Hero />
    <Objectives />
    <AvailableHouses />
    <Lodges />
     <FAQAccordion title="Tenant FAQs" faqs={tenantFAQs} />
      <FAQAccordion title="Landlord/Agent FAQs" faqs={landlordFAQs} />
      <Testimonials />
      <CustomerServiceButton />
      <Footer />
    </>
  )
}
