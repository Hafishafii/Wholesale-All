import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { FaStar } from "react-icons/fa";
import { IoIosArrowForward } from "react-icons/io";
import { type OrderDetailsType } from "../types/Ordertypes";

interface OrderCardProps extends Pick<OrderDetailsType, "image" | "deliveredDate" | "title"> {
  rating: number;
  order: OrderDetailsType;
}

const OrderCard = ({ image, deliveredDate, title, rating, order }: OrderCardProps) => {
  const navigate = useNavigate();
  const [currentRating, setCurrentRating] = useState(rating);
  const [hoverRating, setHoverRating] = useState<number | null>(null);

  const handleClick = () => {
    navigate("/order/:id", { state: order });
  };

  return (
    <div
      onClick={handleClick}
      className="flex items-start gap-4 p-4 bg-white rounded-xl shadow cursor-pointer hover:shadow-lg transition"
    >
      <img src={image} alt={title} className="w-24 h-24 object-cover rounded-lg" />
      <div className="flex-1">
        <p className="text-sm text-gray-600">Delivered On {deliveredDate}</p>
        <h2 className="text-lg font-semibold text-gray-900">{title}</h2>
        <div className="flex items-center gap-1 mt-1 text-yellow-500">
          {Array.from({ length: 5 }).map((_, idx) => {
            const index = idx + 1;
            return (
              <FaStar
                key={idx}
                className={`cursor-pointer transition ${
                  (hoverRating || currentRating) >= index ? "text-yellow-500" : "text-gray-300"
                }`}
                onMouseEnter={() => setHoverRating(index)}
                onMouseLeave={() => setHoverRating(null)}
                onClick={(e) => {
                  e.stopPropagation(); // prevent navigation
                  setCurrentRating(index);
                }}
              />
            );
          })}
        </div>
        <p className="text-sm mt-1 text-blue-600 cursor-pointer hover:underline">
          Rate this product now
        </p>
      </div>
      <IoIosArrowForward className="text-2xl text-gray-400 mt-1" />
    </div>
  );
};

export default OrderCard;
