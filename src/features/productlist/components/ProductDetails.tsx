// src/features/productlist/components/ProductDetails.tsx
import React, { useState } from "react";
import { type Product } from "../types/Products";
import { SizeChartModal } from "../components/SizeChartModal";
import { Link, useNavigate } from "react-router-dom";

interface Props {
  product: Product;
}

const ProductDetails: React.FC<Props> = ({ product }) => {
  const [selectedImage, setSelectedImage] = useState(product.mainImage);
  const [showSizeChart, setShowSizeChart] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [selectedColor, setSelectedColor] = useState(product.color);
  const [cartMessage, setCartMessage] = useState("");

  const navigate = useNavigate();

  const handleQuantityChange = (value: number) => {
    if (value < 1) return;
    setQuantity(value);
  };

  const handleBuyNow = () => {
    navigate("/checkout");
  };

  const handleAddToCart = () => {
    // You can also dispatch an action or update global cart here
    setCartMessage("✅ Added to cart!");
    setTimeout(() => setCartMessage(""), 3000);
  };

  return (
    <div>
      {/* Top Info */}
      <div className="space-y-1">
        <h1 className="text-2xl font-semibold">
          <Link to={`/products/${product.id}`} className="hover:underline text-blue-700">
            {product.title}
          </Link>
        </h1>
        <p className="text-sm text-gray-600">{product.subtitle}</p>
        <p className="text-green-600 text-sm">
          ★ {product.rating} – Very good – 1,643 ratings and 59 reviews
        </p>
      </div>

      {/* Image and Thumbnails */}
      <div className="flex flex-col md:flex-row gap-6 mt-6">
        <div className="md:w-2/5">
          <img
            src={selectedImage}
            alt={product.title}
            className="w-full h-[450px] object-cover rounded-xl shadow-md"
          />
        </div>

        <div className="md:w-2/4 grid grid-cols-2 gap-4 ">
          {product.thumbnails.map((img, index) => (
            <img
              key={index}
              src={img}
              alt={`Thumbnail ${index}`}
              className="w-full h-24 object-cover border rounded-md cursor-pointer"
              onClick={() => setSelectedImage(img)}
            />
          ))}
        </div>
      </div>

      {/* Price, Quantity, Sizes, Buy */}
      <div className="space-y-4 mt-6">
        <div className="text-2xl font-bold text-black">
          ₹{product.price * quantity}
        </div>
        <div className="text-gray-500 line-through">
          ₹{product.originalPrice * quantity}
        </div>

        {/* Quantity */}
        <div className="flex items-center gap-3">
          <label htmlFor="quantity" className="text-sm font-medium">
            Quantity:
          </label>
          <div className="flex border rounded-md">
            <button
              className="px-3 py-1 text-lg"
              onClick={() => handleQuantityChange(quantity - 1)}
            >
              –
            </button>
            <input
              id="quantity"
              type="number"
              value={quantity}
              onChange={(e) => handleQuantityChange(Number(e.target.value))}
              className="w-12 text-center border-l border-r"
              min={1}
            />
            <button
              className="px-3 py-1 text-lg"
              onClick={() => handleQuantityChange(quantity + 1)}
            >
              +
            </button>
          </div>
        </div>

        {/* Color Variants */}
        <p className="text-sm">
          <strong>Color:</strong> {selectedColor} &nbsp;&nbsp;|&nbsp;&nbsp;
          Available Colors: {product.colorVariants?.length ?? 1}
        </p>

        <div className="flex items-center gap-2 mt-1">
          {product.colorVariants.map((hex, index) => (
            <div
              key={index}
              className={`w-6 h-6 rounded-full border-2 cursor-pointer ${
                selectedColor === hex ? "border-black" : "border-gray-300"
              }`}
              style={{ backgroundColor: hex }}
              title={hex}
              onClick={() => setSelectedColor(hex)}
            />
          ))}
        </div>

        {/* Size */}
        <div>
          <h3 className="font-semibold text-sm mb-1">Size</h3>
          <div className="flex items-center gap-2 flex-wrap">
            {["XS", "S", "M", "L", "XL", "XXL"].map((size) => (
              <button
                key={size}
                className="border px-3 py-1 rounded-full text-sm hover:bg-gray-100"
              >
                {size}
              </button>
            ))}
            <button
              onClick={() => setShowSizeChart(true)}
              className="ml-2 text-xs text-blue-600 hover:underline"
            >
              Size Chart
            </button>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex gap-4">
          <button
            onClick={handleBuyNow}
            className="bg-blue-600 text-white px-5 py-2 rounded-md text-sm"
          >
            Buy Now
          </button>
          <button
            onClick={handleAddToCart}
            className="border px-5 py-2 rounded-md text-sm"
          >
            Add to Cart
          </button>
        </div>

        {/* Show Add to Cart Message */}
        {cartMessage && (
          <div className="text-green-600 text-sm mt-2">{cartMessage}</div>
        )}

       <div className="text-sm text-gray-600 space-y-1">
  <div className="flex items-center justify-between">
    <p className="text-black font-medium">
      Deliver to: <span className="text-gray-700">location • 976808</span>
    </p>
    <Link
      to="/change-address"
      className="text-xs border border-blue-600 text-blue-600 px-3 py-1 rounded-md hover:bg-blue-50 transition"
    >
      Change
    </Link>
  </div>
  <p>Delivery: within 3 days, Friday</p>
  <p>10 days return policy</p>
</div>

      </div>

      {/* Specifications */}
      <div className="border-t pt-6 mt-6">
        <h3 className="text-lg font-semibold mb-2">Specifications</h3>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-2 text-sm">
          <li><strong>Pack of:</strong> {product.packOf}</li>
          <li><strong>Fabric:</strong> {product.fabric}</li>
          <li><strong>Sleeve:</strong> {product.sleeve}</li>
          <li><strong>Pattern:</strong> {product.pattern}</li>
          <li><strong>Collar:</strong> {product.collar}</li>
          <li><strong>Color:</strong> {product.color}</li>
        </ul>
      </div>

      {/* Details */}
      <div className="mt-6">
        <h3 className="text-lg font-semibold mb-2">Details</h3>
        <p className="text-sm text-gray-700 leading-relaxed">
          This shirt for men is one of the top selling products from premium quality casual shirts
          collection exclusively manufactured by VeBNoR brand. You can use this men's shirt on
          jeans as well as for formal office wear. Accurate stitching by skilled workers gives
          this shirt for men branded an authentic classic look. You will love to wear this shirt
          for multi-purpose use as men's shirt, formal shirts for men, shirt for boys, casual shirts
          for men, formal shirt.
        </p>
      </div>

      {/* Ratings */}
      <div className="mt-6">
        <h3 className="text-lg font-semibold">Ratings & Reviews</h3>
        <p className="text-green-600 text-sm mt-1">
          ★★★★☆ 1,643 ratings and 59 reviews
        </p>
      </div>

      {/* Modal */}
      {showSizeChart && (
        <SizeChartModal isOpen={showSizeChart} onClose={() => setShowSizeChart(false)} />
      )}
    </div>
  );
};

export default ProductDetails;
