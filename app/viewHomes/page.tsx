"use client";

import React from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";

import NavBar from "@/Components/layout/NavBar";
import Footer from "@/Components/Home/Footer";
import SearchBar from "@/Components/Home/SearchBar";

import { house_List, lodge_List, hostel_List, sharedRoom_List } from "@/libs/house_List";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";



interface Property {
  id: number;
  name: string;
  state: string;
  location: string;
  rent: string;
  rating: number;
  image: string;
}

const ViewHomes = () => {
  const router = useRouter();

  const openProperty = (type: string, id: number) => {
    router.push(`/${type}/${id}`);
  };

  const PropertyCard = (property: Property, type: string) => (
  <div
    onClick={() => openProperty(type, property.id)}
    className="bg-white rounded-lg shadow-md hover:-translate-y-1 hover:shadow-lg transition cursor-pointer overflow-hidden w-[300px] flex flex-col justify-between"
  >
    {/* IMAGE */}
    <div className="relative h-[200px] w-full">
      <Image
        src={property.image}
        alt={property.name}
        fill
        className="object-cover"
      />
    </div>

    {/* DETAILS */}
    <div className="p-4 flex-1 flex flex-col justify-between">
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-1">
          {property.name}
        </h3>

        <p className="text-sm text-gray-500">
          State: {property.state}
        </p>

        <p className="text-sm text-gray-500">
          Location: {property.location}
        </p>

        <p className="text-blue-900 font-semibold mt-2">
          {property.rent}
        </p>
      </div>

      {/* VIEW DETAILS BUTTON */}
      <div className="mt-4">
        <button
          onClick={(e) => {
            e.stopPropagation(); // prevent double navigation
            openProperty(type, property.id);
          }}
          className="w-full bg-blue-900 text-white py-2 rounded-lg font-semibold hover:opacity-90 transition"
        >
          View Details
        </button>
      </div>
    </div>
  </div>
);

  const CategorySection = (
    title: string,
    list: Property[],
    type: string
  ) => (
    <section className="max-w-[1200px] mx-auto px-6 mt-16">

      <h2 className="text-2xl font-bold text-center mb-10 text-gray-900">
        {title}
      </h2>

      <div className="viewhomes-swiper-wrapper">

        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          navigation
          pagination={{ clickable: true }}
          autoplay={{ delay: 5000 }}
          spaceBetween={30}
          breakpoints={{
            320: { slidesPerView: 1 },
            640: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
        >
          {list.map((property) => (
            <SwiperSlide key={property.id}>
              {PropertyCard(property, type)}
            </SwiperSlide>
          ))}
        </Swiper>

      </div>

    </section>
  );

  return (
    <>
      <NavBar />

      <main className="bg-gray-100 min-h-screen pb-20">

        {/* SEARCHBAR */}
        <div className="max-w-[1200px] mx-auto pt-10 px-6">
          <SearchBar />
        </div>

        {/* HEADER */}
        <div className="max-w-[1200px] mx-auto mt-10 px-6 text-center">
          <h1 className="text-3xl font-bold text-gray-900">
            Explore Available Homes
          </h1>

          <p className="text-gray-500 mt-2">
            Browse houses, lodges, hostels and shared rooms across Nigeria
          </p>
        </div>

        {CategorySection("Available Houses", house_List, "property")}
        {CategorySection("Available Lodges", lodge_List, "lodge")}
        {CategorySection("Available Hostels", hostel_List, "hostel")}
        {CategorySection("Available Shared Rooms", sharedRoom_List, "sharedRoom")}

      </main>

      <Footer />
    </>
  );
};

export default ViewHomes;