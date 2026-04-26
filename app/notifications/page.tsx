"use client";

import { useState } from "react";
import { Bell, CheckCircle, Trash2 } from "lucide-react";
import Footer from "@/Components/Home/Footer";
import NavBar from "@/Components/layout/NavBar";

interface Notification {
  id: number;
  title: string;
  message: string;
  time: string;
  read: boolean;
}

export default function NotificationsPage() {

  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: 1,
      title: "New Property Listed",
      message: "A new 2 bedroom apartment has been listed in Port Harcourt.",
      time: "2 minutes ago",
      read: false,
    },
    {
      id: 2,
      title: "Booking Approved",
      message: "Your lodge request at Uniport has been approved.",
      time: "1 hour ago",
      read: false,
    },
    {
      id: 3,
      title: "New Message",
      message: "An agent sent you a message regarding a property.",
      time: "3 hours ago",
      read: true,
    },
    {
      id: 4,
      title: "Price Drop",
      message: "A property you saved just dropped in price.",
      time: "Yesterday",
      read: true,
    },
  ]);

  const markAsRead = (id: number) => {
    setNotifications((prev) =>
      prev.map((note) =>
        note.id === id ? { ...note, read: true } : note
      )
    );
  };

  const clearAll = () => {
    setNotifications([]);
  };

  return (
   <>
   <NavBar />
      <div className="min-h-screen bg-gray-100 py-10 px-6">

      <div className="max-w-3xl mx-auto">

        {/* Header */}

        <div className="flex items-center justify-between mb-8">

          <div className="flex items-center gap-3">
            <Bell className="text-blue-900" size={28} />
            <h1 className="text-2xl font-bold text-gray-900">
              Notifications
            </h1>
          </div>

          {notifications.length > 0 && (
            <button
              onClick={clearAll}
              className="flex items-center gap-2 text-sm text-red-600 hover:text-red-700"
            >
              <Trash2 size={16} />
              Clear All
            </button>
          )}

        </div>

        {/* Notification List */}

        <div className="space-y-4">

          {notifications.length === 0 && (
            <div className="bg-white rounded-lg p-10 text-center shadow">
              <Bell className="mx-auto text-gray-400 mb-4" size={40} />
              <p className="text-gray-500">No notifications yet</p>
            </div>
          )}

          {notifications.map((note) => (
            <div
              key={note.id}
              className={`bg-white p-5 rounded-lg shadow-sm border flex items-start justify-between transition hover:shadow-md ${
                !note.read ? "border-blue-500" : "border-gray-200"
              }`}
            >

              <div className="flex gap-4">

                <div className={`mt-1 w-2 h-2 rounded-full ${
                  note.read ? "bg-gray-300" : "bg-blue-600"
                }`} />

                <div>

                  <h3 className="font-semibold text-gray-900">
                    {note.title}
                  </h3>

                  <p className="text-sm text-gray-600 mt-1">
                    {note.message}
                  </p>

                  <span className="text-xs text-gray-400 mt-2 block">
                    {note.time}
                  </span>

                </div>

              </div>

              {!note.read && (
                <button
                  onClick={() => markAsRead(note.id)}
                  className="text-blue-900 hover:text-blue-700"
                >
                  <CheckCircle size={20} />
                </button>
              )}

            </div>
          ))}

        </div>

      </div>

    </div>
    <Footer />
   </>
  );
}