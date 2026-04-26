// components/AvailableHouses.tsx
"use client";
import React from "react";
import Image from "next/image";
import { FaLongArrowAltRight } from "react-icons/fa";
import { useRouter } from "next/navigation";
import { house_List } from "../../libs/house_List";

interface House {
  id: number;
  name: string;
  state: string;
  location: string;
  rent: string;
  rating: number;
  image: string;
}

// Helper to render stars

const renderStars = (rating: number) => {
  const stars = [];
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 >= 0.5;

  for (let i = 0; i < fullStars; i++) stars.push(<span key={`full-${i}`} className="text-yellow-500">★</span>);
  if (hasHalfStar) stars.push(<span key="half" className="text-yellow-500">☆</span>);
  while (stars.length < 5) stars.push(<span key={`empty-${stars.length}`} className="text-gray-300">★</span>);
  return stars;
};

const AvailableHouses: React.FC = () => {
const router = useRouter();

const handleViewDetails = (id: number) => {
  router.push(`/property/${id}`);
};
  return (
    <section className="py-16 px-6 bg-gray-100">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-12">Featured Homes</h2>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {house_List.slice(0, 4).map((house) => (  // <-- slice first 4 houses
            <div key={house.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow cursor-pointer">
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

        <div className="mt-12 flex justify-center">
          <button className="bg-blue-900 text-white px-6 py-3 rounded-lg flex items-center gap-2 hover:opacity-90 transition" onClick={() => router.push("/viewHomes")}>
         View More Houses <FaLongArrowAltRight />
          </button>
        </div>
      </div>
    </section>
  );
};

export default AvailableHouses;