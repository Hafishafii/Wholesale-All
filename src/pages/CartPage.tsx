import { useState } from "react";
import CartItem from "../features/cart/components/CartItem";
import HeaderLayout from "../components/layouts/HeaderLayout";

type CartItemType = {
  id: number;
  image: string;
  name: string;
  size: string;
  seller: string;
  price: number;
  quantity: number;
};

const mockCartItems: CartItemType[] = [
  // your mock data...
];

const CartPage = () => {
  const [cartItems, setCartItems] = useState(mockCartItems);
  const [selectedItems, setSelectedItems] = useState<number[]>([]);

  const handleQuantityChange = (id: number, qty: number) => {
    setCartItems((items) =>
      items.map((item) => (item.id === id ? { ...item, quantity: qty } : item))
    );
  };

  const handleDelete = (id: number) => {
    setCartItems((items) => items.filter((item) => item.id !== id));
    setSelectedItems((selected) => selected.filter((itemId) => itemId !== id));
  };

  const handleSelectToggle = (id: number) => {
    setSelectedItems((prevSelected) =>
      prevSelected.includes(id)
        ? prevSelected.filter((itemId) => itemId !== id)
        : [...prevSelected, id]
    );
  };

  const handleSelectAllToggle = () => {
    if (selectedItems.length === cartItems.length) {
      // Deselect all
      setSelectedItems([]);
    } else {
      // Select all
      setSelectedItems(cartItems.map((item) => item.id));
    }
  };

  const allSelected = selectedItems.length === cartItems.length;

  const selectedSubtotal = cartItems.reduce((total, item) => {
    if (selectedItems.includes(item.id)) {
      return total + item.price * item.quantity;
    }
    return total;
  }, 0);

  return (
    <HeaderLayout>
      <div className="min-h-screen bg-gray-100 pt-10">
        <div className="max-w-4xl mx-auto bg-white rounded p-4 shadow">
          {/* ✅ Select All Checkbox */}
          <div className="flex items-center mb-4">
            <input
              type="checkbox"
              checked={allSelected}
              onChange={handleSelectAllToggle}
              className="w-5 h-5 accent-blue-600"
              id="selectAll"
            />
            <label
              htmlFor="selectAll"
              className="ml-2 font-medium text-gray-800"
            >
              Select All
            </label>
          </div>

          {cartItems.map((item) => (
            <CartItem
              key={item.id}
              {...item}
              isSelected={selectedItems.includes(item.id)}
              onSelectToggle={() => handleSelectToggle(item.id)}
              onQuantityChange={(qty) => handleQuantityChange(item.id, qty)}
              onDelete={() => handleDelete(item.id)}
              onSaveForLater={() => {}}
            />
          ))}

          <div className="flex justify-between items-center p-4 mt-4 bg-white border-t">
            <div className="text-lg font-semibold">Subtotal</div>
            <div className="text-xl font-bold">
              ₹ {selectedSubtotal}{" "}
              <span className="text-sm font-normal text-gray-500">
                ({selectedItems.length} item
                {selectedItems.length !== 1 && "s"} selected)
              </span>
            </div>
          </div>

          <div className="p-4">
            <button
              className={`w-full py-3 rounded font-semibold ${
                selectedItems.length > 0
                  ? "bg-blue-800 text-white"
                  : "bg-gray-300 text-gray-600 cursor-not-allowed"
              }`}
              disabled={selectedItems.length === 0}
            >
              Proceed to Buy ({selectedItems.length} item
              {selectedItems.length !== 1 && "s"})
            </button>
          </div>
        </div>
      </div>
    </HeaderLayout>
  );
};

export default CartPage;
