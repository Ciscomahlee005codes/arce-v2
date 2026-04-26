"use client";

import { useState, useRef } from "react";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";

type Rental = {
  date: string;
  time: string;
  tourStatus: string;
  rentalStatus: string;
  propertyName: string;
  location: string;
  agent: string;
  image: string;
};

const rentalHistoryData: Rental[] = [
  {
    date: "2025-07-10",
    time: "2:00 PM",
    tourStatus: "Pending",
    rentalStatus: "—",
    propertyName: "Sunrise Villa",
    location: "Ikoyi",
    agent: "Agent Tunde",
    image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6",
  },
  {
    date: "2025-07-08",
    time: "11:00 AM",
    tourStatus: "Completed",
    rentalStatus: "Not Rented",
    propertyName: "Cozy Nest",
    location: "Lekki",
    agent: "Agent Rose",
    image: "https://images.unsplash.com/photo-1572120360610-d971b9d7767c",
  },
  {
    date: "2025-07-06",
    time: "9:30 AM",
    tourStatus: "Completed",
    rentalStatus: "Successful Rental",
    propertyName: "Royal Court",
    location: "Ajah",
    agent: "Agent Emeka",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c",
  },
];

export default function RentalHistory() {

  const [activeTab, setActiveTab] = useState("history");
  const [feedbackOpen, setFeedbackOpen] = useState<number | null>(null);
  const [downloading, setDownloading] = useState(false);
  const [selectedRental, setSelectedRental] = useState<Rental | null>(null);

  const receiptRef = useRef<HTMLDivElement>(null);

  const toggleFeedback = (index:number)=>{
    setFeedbackOpen(prev => prev === index ? null : index)
  }

  const downloadReceipt = async (item: Rental) => {

    setSelectedRental(item)
    setDownloading(true)

    setTimeout(async () => {

      if (!receiptRef.current) return

      const canvas = await html2canvas(receiptRef.current,{
        scale:2,
        backgroundColor:"#ffffff",
        logging:false
      })

      const img = canvas.toDataURL("image/png")

      const pdf = new jsPDF("p","mm","a4")

      const width = 210
      const height = canvas.height * width / canvas.width

      pdf.addImage(img,"PNG",0,0,width,height)

      pdf.save(`ARCE-${item.propertyName}-Receipt.pdf`)

      setDownloading(false)

    },400)
  }

  return (

<div className="bg-gray-50 min-h-screen px-4 md:px-6 py-10">

{/* Download Notification */}

{downloading && (
<div className="fixed top-6 right-6 bg-[#160053] text-white px-4 py-2 rounded-lg shadow-lg z-50">
Generating receipt...
</div>
)}

{/* Tabs */}

<div className="flex gap-4 mb-10">

<button
onClick={()=>setActiveTab("history")}
className={`px-4 py-2 rounded-md border ${
activeTab==="history"
? "bg-[#160053] text-white"
: "border-[#160053] text-[#160053]"
}`}
>
Rental History
</button>

<button
onClick={()=>setActiveTab("list")}
className={`px-4 py-2 rounded-md border ${
activeTab==="list"
? "bg-[#160053] text-white"
: "border-[#160053] text-[#160053]"
}`}
>
List Apartment
</button>

</div>

{/* HISTORY */}

{activeTab === "history" && (

<div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

{rentalHistoryData.map((item,i)=>(
<div key={i} className="bg-white rounded-xl shadow-sm overflow-hidden border">

<img
src={item.image}
className="h-44 w-full object-cover"
/>

<div className="p-5 space-y-2">

<h3 className="font-semibold text-[#160053]">
{item.propertyName}
</h3>

<p className="text-sm text-gray-500">
📍 {item.location}
</p>

<p className="text-sm text-gray-500">
Agent: {item.agent}
</p>

<p className="text-sm">
Tour: <span className="font-medium">{item.tourStatus}</span>
</p>

<p className="text-sm">
Rental: <span className="font-medium">{item.rentalStatus}</span>
</p>

<div className="flex gap-2 pt-3">

{item.tourStatus==="Completed" && (

<button
onClick={()=>toggleFeedback(i)}
className="text-xs bg-[#160053] text-white px-3 py-2 rounded"
>
Feedback
</button>

)}

{item.rentalStatus==="Successful Rental" && (

<button
onClick={()=>downloadReceipt(item)}
className="text-xs bg-green-600 text-white px-3 py-2 rounded"
>
Receipt
</button>

)}

</div>

{/* Feedback */}

{feedbackOpen === i && (

<div className="mt-4 border-t pt-4 space-y-3">

<p className="font-medium">
Rate this property
</p>

<div className="flex gap-2 text-xl text-yellow-400">
★★★★★
</div>

<textarea
className="w-full border rounded-md p-2 text-sm"
placeholder="Write your feedback..."
/>

<button className="bg-[#160053] text-white px-4 py-2 rounded text-sm">
Submit
</button>

</div>

)}

</div>

</div>
))}

</div>

)}

{/* LIST APARTMENT */}

{activeTab==="list" && (

<div className="bg-white p-6 rounded-xl shadow-sm max-w-xl">

<h2 className="text-xl font-bold text-[#160053] mb-4">
List an Apartment
</h2>

<form className="space-y-4">

<input className="w-full border p-3 rounded" placeholder="Property Name"/>
<input className="w-full border p-3 rounded" placeholder="Location"/>
<input className="w-full border p-3 rounded" placeholder="State"/>
<input className="w-full border p-3 rounded" placeholder="House Type"/>
<input className="w-full border p-3 rounded" placeholder="Bedrooms"/>
<input className="w-full border p-3 rounded" placeholder="Rent"/>

<button className="bg-[#160053] text-white w-full py-3 rounded">
Submit Apartment
</button>

</form>

</div>

)}

{/* RECEIPT TEMPLATE */}

{selectedRental && (

<div className="fixed -top-[9999px] left-0">

<div
ref={receiptRef}
className="w-[800px] bg-white p-10 text-gray-800"
>

<h1 className="text-3xl font-bold text-[#160053] mb-6">
ARCE Housing Receipt
</h1>

<p><b>Property:</b> {selectedRental.propertyName}</p>
<p><b>Location:</b> {selectedRental.location}</p>
<p><b>Agent:</b> {selectedRental.agent}</p>
<p><b>Status:</b> {selectedRental.rentalStatus}</p>

<hr className="my-6"/>

<p>Apartment Rent: ₦1,200,000</p>
<p>Service Fee: ₦50,000</p>

<h3 className="mt-4 font-bold">
Total: ₦1,250,000
</h3>

<p className="mt-10 text-sm text-gray-500">
Thank you for choosing ARCE Housing
</p>

</div>

</div>

)}

</div>
  );
}