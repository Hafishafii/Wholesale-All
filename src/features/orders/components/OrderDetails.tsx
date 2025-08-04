import React, { useState } from "react";
import { FaDownload, FaHome, FaUser, FaStar } from "react-icons/fa";
import { Link } from "react-router-dom";
import axios from "axios";
import type { OrderDetailsType } from "../types/Ordertypes";

interface Props {
  order: OrderDetailsType;
}

const OrderDetails: React.FC<Props> = ({ order }) => {
  const [review, setReview] = useState("");
  const [submittedReview, setSubmittedReview] = useState("");

  const handleReviewSubmit = () => {
    if (!review.trim()) return;
    setSubmittedReview(review);
    setReview("");
  };

  const handleDownloadInvoice = async () => {
    try {
      const response = await axios.get(
        `http://localhost:3000/api/invoices/${order.id}`,
        {
          responseType: "blob",
        }
      );

      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", `invoice-${order.id}.pdf`);
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (error) {
      console.error("Failed to download invoice:", error);
      alert("Failed to download invoice.");
    }
  };

  return (
    <div className="bg-gray-100 w-full py-10 px-4">
      <div className="max-w-5xl mx-auto bg-white p-6 rounded-xl shadow-md">
        <h2 className="text-3xl font-bold text-center mb-8 text-gray-800">
          Order Details
        </h2>

        <div className="flex flex-col md:flex-row gap-6">
          <img
            src={order.image}
            alt={order.title}
            className="w-52 h-64 object-cover rounded-lg shadow"
          />
          <div className="flex-1 space-y-2">
            <p className="text-gray-500">Order ID - {order.id}</p>
            <Link
              to={`/orders/${order.id}`}
              className="text-xl font-semibold text-blue-600 hover:underline"
            >
              {order.title}
            </Link>
            <p className="text-gray-700">{order.color}</p>
            <p className="text-gray-700">Quantity: {order.quantity}</p>
            <p className="font-bold text-lg text-green-700 mt-2">
              ₹{order.price}{" "}
              <span className="text-sm text-gray-500">per piece</span>
            </p>
          </div>
        </div>

        {/* Order Tracking */}
        <div className="mt-10">
          <h4 className="text-xl font-semibold text-gray-800 mb-4">
            Order Tracking
          </h4>
          <div className="relative border-l-4 border-blue-600 pl-6 space-y-6">
            <div className="flex items-start">
              <div className="w-4 h-4 rounded-full bg-blue-600 mt-1.5"></div>
              <div className="ml-4">
                <p className="font-medium text-blue-700">Order Confirmed</p>
                <p className="text-sm text-gray-500">{order.confirmedDate}</p>
              </div>
            </div>

            <div className="flex items-start">
              <div className="w-4 h-4 rounded-full bg-blue-600 mt-1.5"></div>
              <div className="ml-4">
                <p className="font-medium text-blue-700">Shipped</p>
                <p className="text-sm text-gray-500">July 24, 2025</p>
              </div>
            </div>

            <div className="flex items-start">
              <div className="w-4 h-4 rounded-full bg-blue-600 mt-1.5"></div>
              <div className="ml-4">
                <p className="font-medium text-blue-700">Out for Delivery</p>
                <p className="text-sm text-gray-500">July 26, 2025</p>
              </div>
            </div>

            <div className="flex items-start">
              <div className="w-4 h-4 rounded-full bg-green-600 mt-1.5"></div>
              <div className="ml-4">
                <p className="font-medium text-green-700">Delivered</p>
                <p className="text-sm text-gray-500">{order.deliveredDate}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Review */}
        <div className="mt-10">
          <p className="font-semibold text-gray-800">Rate the product</p>
          <div className="flex gap-1 text-yellow-400 mt-1">
            {[...Array(5)].map((_, i) => (
              <FaStar key={i} />
            ))}
          </div>

          <div className="flex mt-2">
            <input
              className="border px-3 py-2 w-full rounded-l-md focus:outline-none focus:ring-2 focus:ring-blue-200"
              placeholder="Add Review"
              value={review}
              onChange={(e) => setReview(e.target.value)}
            />
            <button
              className="bg-blue-600 text-white px-4 py-2 rounded-r-md hover:bg-blue-700 transition"
              onClick={handleReviewSubmit}
            >
              Submit
            </button>
          </div>

          {submittedReview && (
            <div className="mt-3 p-3 bg-blue-50 text-sm text-blue-700 rounded-md border border-blue-200">
              ✅ Your review: "{submittedReview}"
            </div>
          )}
        </div>

        {/* Invoice Download */}
        <div className="mt-10">
          <button
            onClick={handleDownloadInvoice}
            className="flex items-center gap-2 border px-4 py-2 rounded-md hover:bg-gray-100 transition text-gray-800"
          >
            <FaDownload /> Download Invoice
          </button>
        </div>

        {/* Delivery Info */}
        <div className="mt-10">
          <h4 className="font-semibold text-gray-800 mb-2">Delivery Details</h4>
          <p className="text-gray-700 mb-1">
            <FaHome className="inline mr-2 text-gray-600" />
            {order.shop}
          </p>
          <p className="text-gray-700">
            <FaUser className="inline mr-2 text-gray-600" />
            {order.contact}
          </p>
        </div>

        {/* Price Info */}
        <div className="mt-10">
          <h4 className="font-semibold text-gray-800 mb-2">Price Details</h4>
          <p className="text-gray-700">Price Per Piece: ₹{order.price}</p>
          <p className="text-gray-700">Discount: {order.discount}%</p>
          <p className="text-gray-700">Quantity: {order.quantity}</p>
          <p className="font-bold text-xl mt-1 text-green-800">
            Total Amount: ₹{order.total}
          </p>
        </div>
      </div>
    </div>
  );
};

export default OrderDetails;
