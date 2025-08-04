import React from "react";
import type { Address } from "../../../types/address";

interface Props {
  address: Address;
  onEdit: () => void;
  onDelete: () => void;
  onView: () => void;
  onSelect?: () => void;
  fromCheckout?: boolean;
}

const AddressCard: React.FC<Props> = ({
  address,
  onEdit,
  onDelete,
  onView,
  onSelect,
  fromCheckout = false,
}) => {
  return (
    <div className="border border-dashed border-gray-400 rounded-lg p-4 text-sm bg-white shadow-sm">
      <p className="font-semibold">{address.name}</p>
      <p>
        {address.street}, {address.city}
      </p>
      <p>
        {address.state}, {address.country}
      </p>
      <p>Pincode: {address.postalCode}</p>
      <p>Phone: {address.phone}</p>

      <div className="pt-2 flex gap-4 text-blue-600 text-sm">
        <button onClick={onEdit}>Edit</button>
        <span>|</span>
        <button onClick={onDelete}>Remove</button>
        <span>|</span>
        <button onClick={onView}>View</button>
      </div>

      <div className="pt-4">
        <button
          className={`btn ${
            fromCheckout
              ? "bg-blue-600 text-white"
              : "bg-gray-300 text-gray-500 cursor-not-allowed"
          }`}
          onClick={fromCheckout ? onSelect : undefined}
          disabled={!fromCheckout}
        >
          Select
        </button>
      </div>
    </div>
  );
};

export default AddressCard;
