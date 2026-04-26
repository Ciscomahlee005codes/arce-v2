"use client";

import { useState, ChangeEvent } from "react";
import { FaSliders, FaBed, FaBath, FaWifi, FaCar, FaCouch, FaWater, FaBolt, FaUsers } from "react-icons/fa6";
import {FaSearch, FaSwimmingPool, FaShieldAlt} from "react-icons/fa";
import { MdKitchen, MdMeetingRoom, MdSecurity, MdLocalLaundryService } from "react-icons/md";
import { house_List, lodge_List, sharedRoom_List, hostel_List } from "../../libs/house_List";
import Image from "next/image";
import { useRouter } from "next/navigation";

type Amenity = {
  label: string;
  value: number | boolean;
  icon: React.ElementType;
};

type Property = {
  id: number;
  name: string;
  image: string;
  rating: number;
  state: string;
  location: string;
  rent: string;
  description: string;
  amenities: Amenity[];
  type: "house" | "lodge" | "shared" | "hostel";
};

const categories = [
  "All Categories",
  "By State",
  "By Location",
  "By Bedrooms",
  "By House Type",
  "By Rent",
];

export default function SearchBar() {
  const [category, setCategory] = useState<string>("All Categories");
  const [showFilters, setShowFilters] = useState<boolean>(false);
  const [query, setQuery] = useState<string>("");
  const [filteredItems, setFilteredItems] = useState<Property[]>([]);
  const router = useRouter();

  const allProperties: Property[] = [
    ...house_List.map((h) => ({ ...h, type: "house" as const })),
    ...lodge_List.map((l) => ({ ...l, type: "lodge" as const })),
    ...sharedRoom_List.map((s) => ({ ...s, type: "shared" as const })),
    ...hostel_List.map((hs) => ({ ...hs, type: "hostel" as const })),
  ];

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setQuery(value);

    if (!value.trim()) {
      setFilteredItems([]);
      return;
    }

    const lowerQuery = value.toLowerCase();

    const results = allProperties.filter((item) => {
      switch (category) {
        case "By State":
          return item.state.toLowerCase().includes(lowerQuery);
        case "By Location":
          return item.location.toLowerCase().includes(lowerQuery);
        case "By Bedrooms":
          return item.name.toLowerCase().includes(lowerQuery);
        case "By House Type":
          return item.type.toLowerCase().includes(lowerQuery);
        case "By Rent":
          return item.rent.toLowerCase().includes(lowerQuery);
        case "All Categories":
        default:
          return (
            item.name.toLowerCase().includes(lowerQuery) ||
            item.location.toLowerCase().includes(lowerQuery) ||
            item.state.toLowerCase().includes(lowerQuery)
          );
      }
    });

    setFilteredItems(results);
  };

 const handleSelectItem = (item: Property) => {
  switch (item.type) {
    case "house":
      router.push(`/property/${item.id}`);
      break;

    case "lodge":
      router.push(`/lodge/${item.id}`);
      break;

    case "shared":
      router.push(`/sharedRoom/${item.id}`);
      break;

    case "hostel":
      router.push(`/hostel/${item.id}`);
      break;

    default:
      router.push(`/property/${item.id}`);
  }
};
   
  return (
    <div className="w-full flex flex-col items-center relative mt-8 px-4 sm:px-6 md:px-10">
      {/* Search Bar */}
      <div className="w-full max-w-2xl flex items-center bg-white rounded-3xl shadow-lg overflow-hidden">
        <button
          className="bg-indigo-900 text-white px-4 py-3 flex items-center justify-center hover:bg-indigo-800 transition-colors"
          onClick={() => setShowFilters(!showFilters)}
        >
          <FaSliders size={20} />
        </button>
        <input
          type="text"
          placeholder={`Search ${category.toLowerCase()}`}
          value={query}
          onChange={handleInputChange}
          className="flex-1 px-4 py-3 outline-none text-gray-700 placeholder-gray-400 text-sm sm:text-base"
        />
        <div className="bg-indigo-900 px-4 py-3 flex items-center justify-center text-white hidden sm:flex">
          <FaSearch size={18} />
        </div>
      </div>

      {/* Filters */}
      {showFilters && (
        <div className="flex flex-wrap gap-2 mt-3 justify-center">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                category === cat
                  ? "bg-indigo-900 text-white"
                  : "bg-gray-200 text-gray-700 hover:bg-indigo-100"
              }`}
              onClick={() => {
                setCategory(cat);
                setQuery("");
                setFilteredItems([]);
              }}
            >
              {cat}
            </button>
          ))}
        </div>
      )}

      {/* Dropdown */}
      {query && (
        <ul className="absolute top-full mt-2 w-full max-w-2xl bg-white shadow-xl rounded-xl overflow-auto z-50 max-h-96 animate-fadeSlide">
          {filteredItems.length > 0 ? (
            filteredItems.map((item) => (
              <li
                key={`${item.id}-${item.name}`}
                className="flex items-center p-3 hover:bg-indigo-50 cursor-pointer gap-4 border-b last:border-b-0 transition"
                onClick={() => handleSelectItem(item)}
              >
                <div className="w-16 h-16 relative flex-shrink-0">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover rounded-lg"
                  />
                </div>
                <div className="flex flex-col">
                  <h4 className="text-gray-900 font-semibold text-sm sm:text-base">{item.name}</h4>
                  <span className="text-gray-500 text-xs sm:text-sm">
                    {item.location} — {item.state}
                  </span>
                </div>
              </li>
            ))
          ) : (
            <li className="p-4 text-center text-gray-400 italic">No results found for "{query}"</li>
          )}
        </ul>
      )}

      <style jsx>{`
        @keyframes fadeSlide {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeSlide {
          animation: fadeSlide 0.3s ease-in-out;
        }
      `}</style>
    </div>
  );
}