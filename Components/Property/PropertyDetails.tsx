"use client";

import { useState } from "react";
import Image from "next/image";
import {
FaBed,
FaBath,
FaWifi,
FaCar,
FaCouch,
FaSwimmingPool,
FaShieldAlt,
FaBolt,
FaUsers
} from "react-icons/fa";

import { FaWater } from "react-icons/fa6";

import {
MdKitchen,
MdMeetingRoom,
MdSecurity,
MdLocalLaundryService
} from "react-icons/md";

const iconMap: any = {
bed: FaBed,
bath: FaBath,
wifi: FaWifi,
car: FaCar,
couch: FaCouch,
pool: FaSwimmingPool,
shield: FaShieldAlt,
bolt: FaBolt,
users: FaUsers,
water: FaWater,
kitchen: MdKitchen,
meeting: MdMeetingRoom,
security: MdSecurity,
laundry: MdLocalLaundryService
};

export default function PropertyDetails({ house }: any) {

const [showModal, setShowModal] = useState(false);
const [step, setStep] = useState(0);
const [loading, setLoading] = useState(false);

const [showChat, setShowChat] = useState(false);
const [chatMessages, setChatMessages] = useState<any[]>([]);
const [chatInput, setChatInput] = useState("");

const [formData, setFormData] = useState({
tourType:"",
date:"",
time:"",
name:"",
phone:"",
paymentMethod:""
});

/* ---------------- CHAT ---------------- */

const handleSendMessage = () => {

if (!chatInput.trim()) return;

setChatMessages((prev)=>[
...prev,
{ text: chatInput, sender:"user" }
]);

setChatInput("");

setTimeout(()=>{

setChatMessages((prev)=>[
...prev,
{ text:"Hello 👋 An ARCE agent will reply shortly.", sender:"agent" }
]);

},1000);

};

/* ---------------- FORM ---------------- */

const handleNext = () => setStep((prev)=>prev+1);
const handleBack = () => setStep((prev)=>prev-1);

const handleChange = (e:any)=>{
setFormData({
...formData,
[e.target.name]:e.target.value
});
};

const handleSubmit = (e:any)=>{

e.preventDefault();
setLoading(true);

setTimeout(()=>{

setLoading(false);
alert("Tour booked successfully!");

setShowModal(false);
setStep(0);

setFormData({
tourType:"",
date:"",
time:"",
name:"",
phone:"",
paymentMethod:""
});

},2000);

};

return (

<div className="max-w-6xl mx-auto bg-white rounded-2xl shadow-xl p-8 mt-10 border border-gray-100">

{/* PROPERTY IMAGE */}

<Image
src={house.image}
alt={house.name}
width={1000}
height={500}
className="w-full h-[420px] object-cover rounded-xl"
/>

{/* PROPERTY INFO */}

<div className="mt-6 space-y-2">

<h2 className="text-2xl font-bold text-[#160053]">
{house.name}
</h2>

<p><strong>State:</strong> {house.state}</p>
<p><strong>Location:</strong> {house.location}</p>
<p><strong>Rating:</strong> {house.rating}/5</p>
<p><strong>Rent:</strong> {house.rent}</p>
<p><strong>Description:</strong> {house.description}</p>

</div>

{/* AMENITIES */}

<div className="mt-6">

<h3 className="font-semibold text-lg text-[#160053] mb-3">
Amenities
</h3>

<div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">

{house.amenities?.map((a:any,i:number)=>{

const Icon = iconMap[a.icon];

return (

<div
key={i}
className="flex items-center gap-2 bg-gray-100 p-3 rounded-lg hover:bg-gray-200 transition"
>

{Icon && <Icon className="text-[#160053] text-lg"/>}

<span>{a.label}</span>

</div>

);

})}

</div>
</div>

{/* ACTION BUTTONS */}

<div className="flex gap-4 justify-center mt-8 flex-wrap">

<button
onClick={()=>setShowModal(true)}
className="bg-[#160053] text-white px-6 py-2 rounded-lg hover:bg-purple-900"
>
Book House Tour
</button>

<button
onClick={()=>setShowChat(!showChat)}
className="border border-[#160053] text-[#160053] px-6 py-2 rounded-lg hover:bg-gray-100"
>
Chat with Agent
</button>

</div>

{/* BOOKING MODAL */}

{showModal && (

<div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">

<div className="bg-white w-[90%] max-w-md p-6 rounded-xl relative">

<h3 className="text-xl font-bold mb-4 text-center">
Book House Tour
</h3>

{loading ? (

<div className="text-center py-10">
Processing booking...
</div>

) : (

<form onSubmit={handleSubmit} className="space-y-4">

{/* STEP 0 */}

{step===0 && (

<select
name="tourType"
value={formData.tourType}
onChange={handleChange}
className="w-full border p-2 rounded"
required
>

<option value="">Select Tour Type</option>
<option value="physical">Physical Tour</option>
<option value="virtual">Virtual Tour</option>

</select>

)}

{/* STEP 1 */}

{step===1 && (

<>

<input
type="date"
name="date"
value={formData.date}
onChange={handleChange}
className="w-full border p-2 rounded"
required
/>

<input
type="time"
name="time"
value={formData.time}
onChange={handleChange}
className="w-full border p-2 rounded"
required
/>

</>

)}

{/* STEP 2 */}

{step===2 && (

<>

<input
type="text"
name="name"
placeholder="Full Name"
value={formData.name}
onChange={handleChange}
className="w-full border p-2 rounded"
required
/>

<input
type="tel"
name="phone"
placeholder="Phone Number"
value={formData.phone}
onChange={handleChange}
className="w-full border p-2 rounded"
required
/>

</>

)}

{/* STEP 3 */}

{step===3 && (

<select
name="paymentMethod"
value={formData.paymentMethod}
onChange={handleChange}
className="w-full border p-2 rounded"
required
>

<option value="">Select Payment Method</option>
<option value="transfer">Bank Transfer</option>
<option value="card">Debit Card</option>
<option value="cash">Cash on Arrival</option>

</select>

)}

{/* NAV BUTTONS */}

<div className="flex gap-3 pt-3">

{step>0 && (

<button
type="button"
onClick={handleBack}
className="border px-4 py-2 rounded"
>
Back
</button>

)}

{step<3 && (

<button
type="button"
onClick={handleNext}
className="bg-[#160053] text-white px-4 py-2 rounded"
>
Next
</button>

)}

{step===3 && (

<button
type="submit"
className="bg-[#160053] text-white px-4 py-2 rounded"
>
Confirm Booking
</button>

)}

</div>

</form>

)}

<button
className="absolute top-3 right-4 text-xl"
onClick={()=>setShowModal(false)}
>
×
</button>

</div>
</div>

)}

{/* CHAT */}

{showChat && (

<div className="fixed bottom-20 right-6 w-[300px] bg-white shadow-xl rounded-xl flex flex-col">

<div className="bg-[#160053] text-white p-3 flex justify-between">

Agent Chat

<button onClick={()=>setShowChat(false)}>
×
</button>

</div>

<div className="flex-1 p-3 space-y-2 overflow-y-auto h-[250px]">

{chatMessages.map((msg,i)=>(

<div
key={i}
className={`p-2 rounded max-w-[80%] ${
msg.sender==="user"
? "bg-purple-200 ml-auto"
: "bg-gray-200"
}`}
>

{msg.text}

</div>

))}

</div>

<div className="flex border-t">

<input
className="flex-1 p-2 outline-none"
value={chatInput}
onChange={(e)=>setChatInput(e.target.value)}
placeholder="Type message"
/>

<button
onClick={handleSendMessage}
className="bg-[#160053] text-white px-3"
>
Send
</button>

</div>

</div>

)}

</div>

);
}