import React, { useState } from "react";
import NotificationCard from "../features/auth/components/NotificationCard";
import { FaArrowLeft } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import HeaderLayout from "../components/layouts/HeaderLayout";

const notificationsData = [
  { message: "Your order of 200 shirt accepted.........", time: "1 hr" },
  { message: "Your order of 250 pants rejected.........", time: "1 hr" },
  { message: "New collection uploaded.......", time: "2 hr" },
  { message: "New collection of pants uploaded.......", time: "2 hr" },
  { message: "Your order of 250 pants rejected.......", time: "3 hr" },
  { message: "Your order of 200 shirt accepted.........", time: "3 hr" },
  { message: "New collections uploaded.......", time: "3 hr" },
];

const Notifications: React.FC = () => {
  const navigate = useNavigate();
  const [readStatus, setReadStatus] = useState(
    Array(notificationsData.length).fill(false)
  );

  const handleRead = (index: number) => {
    setReadStatus((prev) => prev.map((r, i) => (i === index ? true : r)));
  };

  return (
    <HeaderLayout>
      <div className="min-h-screen bg-gray-200">
        {/* Header */}
        <div className=" px-4 py-4 flex items-center justify-between ">
          <button className="p-2" onClick={() => navigate("/home")}>
            <FaArrowLeft
              className="text-gray-700"
              size={18}
              style={{ cursor: "pointer" }}
            />
          </button>
          <h1 className="text-lg font-semibold text-gray-900">Notification</h1>
          <button
            className="text-blue-900 font-medium text-sm"
            style={{ cursor: "pointer" }}
            onClick={() =>
              setReadStatus(Array(notificationsData.length).fill(true))
            }
          >
            Read All
          </button>
        </div>

        {/* Notifications List */}
        <div className="p-4 space-y-3">
          {notificationsData.map((note, index) => (
            <NotificationCard
              key={index}
              message={note.message}
              time={note.time}
              read={readStatus[index]}
              onRead={() => handleRead(index)}
            />
          ))}
        </div>
      </div>
    </HeaderLayout>
  );
};

export default Notifications;
