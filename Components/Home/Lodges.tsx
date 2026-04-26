// components/Lodges.tsx
"use client";
import React, { useState } from "react";
import Image from "next/image";
import { FaLongArrowAltRight } from "react-icons/fa";
import { lodge_List, sharedRoom_List, hostel_List } from "../../libs/house_List";
import { useRouter } from "next/navigation";


interface House {
  id: number;
  name: string;
  state: string;
  location: string;
  rent: string;
  rating: number;
  image: string;
}

const renderStars = (rating: number) => {
  const stars = [];
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 >= 0.5;

  for (let i = 0; i < fullStars; i++) stars.push(<span key={`full-${i}`} className="text-yellow-500">★</span>);
  if (hasHalfStar) stars.push(<span key="half" className="text-yellow-500">☆</span>);
  while (stars.length < 5) stars.push(<span key={`empty-${stars.length}`} className="text-gray-300">★</span>);
  return stars;
};

const Lodges: React.FC = () => {
  const [activeTab, setActiveTab] = useState<"Lodges" | "Shared Rooms" | "Hostels">("Lodges");
const router = useRouter();

 const handleViewDetails = (id: number) => {
  router.push(`/property/${id}`);
};

  const displayedList =
    activeTab === "Lodges"
      ? lodge_List
      : activeTab === "Shared Rooms"
      ? sharedRoom_List
      : hostel_List;

  return (
    <section className="py-16 px-6 bg-gray-100">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-12">
          Featured For Students
        </h2>

        {/* Filter Tabs */}
        <div className="flex justify-center flex-wrap gap-4 mb-8">
          {["Lodges", "Shared Rooms", "Hostels"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab as any)}
              className={`px-4 py-2 rounded-md border font-medium transition ${
                activeTab === tab
                  ? "bg-blue-900 text-white border-blue-900"
                  : "bg-transparent text-blue-900 border-blue-900 hover:bg-blue-900 hover:text-white"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {displayedList.slice(0, 3).map((house) => (
            <div
              key={house.id}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition cursor-pointer"
            >
              <div className="relative w-full h-48">
                <Image src={house.image} alt={house.name} fill className="object-cover" />
              </div>
              <div className="p-4 space-y-2">
                <h3 className="text-lg font-semibold text-gray-900">{house.name}</h3>
                <p className="text-gray-600 text-sm">State: {house.state}</p>
                <p className="text-gray-600 text-sm">Location: {house.location}</p>
                <p className="text-gray-600 text-sm">Annual Rent: {house.rent}</p>
                <div className="flex">{renderStars(house.rating)}</div>
              </div>
              <div className="p-4 flex justify-end">
                <button
                  onClick={() => handleViewDetails(house.id)}
                  className="bg-blue-900 text-white px-4 py-2 rounded-lg hover:opacity-90 transition"
                >
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* View More Button */}
        <div className="mt-12 flex justify-center">
          <button  className="bg-blue-900 text-white px-6 py-3 rounded-lg flex items-center gap-2 hover:opacity-90 transition" onClick={() => router.push("/viewHomes")}>
            View More {activeTab} <FaLongArrowAltRight />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Lodges;