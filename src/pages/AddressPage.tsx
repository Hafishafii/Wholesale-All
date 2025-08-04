import { useState } from "react";
import type { Address } from "../types/address";
import "../styles/address.css";
import { useNavigate, useLocation } from "react-router-dom";
import AddressFormModal from "../features/address/components/AddressFormModal";
import ViewAddressModal from "../features/address/components/ViewAddressModal";

const dummyAddresses: (Address & { id: number })[] = [
  {
    id: 1,
    name: "Atharv Krishna",
    phone: "+91 8113065206",
    street: "abc street",
    city: "kochi",
    postalCode: "682001",
    state: "Kerala",
    country: "India",
  },
  {
    id: 2,
    name: "Kashi",
    phone: "+91 9446439546",
    street: "xyz street",
    city: "kottayam",
    postalCode: "686540",
    state: "kerala",
    country: "India",
  },
];

const AddressPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const fromCheckout = location.state?.fromCheckout === true;

  const [addresses, setAddresses] = useState(dummyAddresses);
  const [selectedAddress, setSelectedAddress] = useState<
    (Address & { id: number }) | null
  >(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isViewOpen, setIsViewOpen] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [confirmAddress, setConfirmAddress] = useState<
    (Address & { id: number }) | null
  >(null);

  const handleAdd = () => {
    setSelectedAddress(null);
    setIsEdit(false);
    setIsFormOpen(true);
  };

  const handleEdit = (address: Address & { id: number }) => {
    setSelectedAddress(address);
    setIsEdit(true);
    setIsFormOpen(true);
  };

  const handleView = (address: Address & { id: number }) => {
    setSelectedAddress(address);
    setIsViewOpen(true);
  };

  const handleRemove = (id: number) => {
    setAddresses((prev) => prev.filter((addr) => addr.id !== id));
  };

  const handleSave = (data: Address) => {
    if (isEdit && selectedAddress) {
      setAddresses((prev) =>
        prev.map((addr) =>
          addr.id === selectedAddress.id ? { ...addr, ...data } : addr
        )
      );
    } else {
      setAddresses((prev) => [...prev, { ...data, id: Date.now() }]);
    }
    setIsFormOpen(false);
  };

  const handleSelect = (address: Address & { id: number }) => {
    setConfirmAddress(address);
    setShowConfirm(true);
  };

  const confirmSelection = () => {
    if (confirmAddress) {
      navigate("/checkout", { state: { selectedAddress: confirmAddress } });
    }
  };

  return (
    <div className="min-h-screen p-6 bg-[#f7f7f7]">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold mb-8 text-center">My Addresses</h2>
        <div className="address-container">
          <div className="add-card cursor-pointer" onClick={handleAdd}>
            <div className="text-center">
              <span className="text-4xl font-bold">+</span>
              <p className="mt-2">Add Address</p>
            </div>
          </div>

          {addresses.map((addr, idx) => (
            <div key={addr.id} className="address-card relative">
              {idx === 0 && (
                <span className="absolute top-3 right-3 bg-gray-400 text-white text-xs px-2 py-1 rounded-full shadow">
                  Default
                </span>
              )}
              <div className="text-sm text-gray-800 space-y-1">
                <p>
                  <strong>Name:</strong> {addr.name}
                </p>
                <p>
                  <strong>Address:</strong> {addr.street}, {addr.city},{" "}
                  {addr.state}, {addr.country}
                </p>
                <p>
                  <strong>Pincode:</strong> {addr.postalCode}
                </p>
                <p>
                  <strong>Phone:</strong> {addr.phone}
                </p>
              </div>
              <div className="flex justify-between items-center mt-4 text-sm font-medium text-blue-600">
                <div className="flex gap-2">
                  <button
                    onClick={() => handleEdit(addr)}
                    className="hover:underline"
                  >
                    Edit
                  </button>
                  <span>|</span>
                  <button
                    onClick={() => handleRemove(addr.id)}
                    className="hover:underline"
                  >
                    Remove
                  </button>
                  <span>|</span>
                  <button
                    onClick={() => handleView(addr)}
                    className="hover:underline"
                  >
                    View
                  </button>
                </div>

                {fromCheckout ? (
                  <button
                    onClick={() => handleSelect(addr)}
                    className="px-3 py-1 bg-blue-800 text-white rounded hover:bg-blue-900"
                  >
                    Select
                  </button>
                ) : (
                  <button
                    disabled
                    className="px-3 py-1 bg-gray-300 text-gray-500 rounded cursor-not-allowed"
                  >
                    Select
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        {isFormOpen && (
          <AddressFormModal
            initialData={
              selectedAddress ?? {
                name: "",
                phone: "",
                street: "",
                city: "",
                postalCode: "",
                state: "",
                country: "",
              }
            }
            onClose={() => setIsFormOpen(false)}
            onSave={handleSave}
          />
        )}

        {isViewOpen && selectedAddress && (
          <ViewAddressModal
            isOpen={isViewOpen}
            onClose={() => setIsViewOpen(false)}
            address={selectedAddress}
          />
        )}

        {showConfirm && confirmAddress && (
          <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
            <div className="bg-white rounded-lg p-6 max-w-sm w-full shadow-lg">
              <p className="mb-4 text-lg font-medium">
                Are you sure you want to select this address for checkout?
              </p>
              <div className="flex justify-end gap-4">
                <button
                  className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300"
                  onClick={() => setShowConfirm(false)}
                >
                  Cancel
                </button>
                <button
                  className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                  onClick={confirmSelection}
                >
                  Yes
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AddressPage;
