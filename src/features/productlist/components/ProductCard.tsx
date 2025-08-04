import React from "react";
import { Link } from "react-router-dom";
import { Star } from "lucide-react";
import { type Product } from "../types/Products";

interface Props {
  product: Product;
}

const ProductCard: React.FC<Props> = ({ product }) => {
  return (
    <Link to={`/product/${product.id}`} className="bg-white p-3 rounded-xl shadow-sm flex flex-col">
      <div className="md:w-2/4 rounded-md overflow-hidden">
        <img
          src={product.mainImage}
          alt={product.title}
          className="w-full h-full object-cover"
        />
      </div>
      <h2 className="text-sm font-semibold mt-2 line-clamp-1">{product.title}</h2>
      <p className="text-xs text-gray-500 line-clamp-2">{product.description}</p>

      <div className="flex text-green-500 mt-1">
        {Array.from({ length: product.rating }).map((_, idx) => (
          <Star key={idx} size={14} fill="currentColor" stroke="none" />
        ))}
      </div>

      <div className="mt-1">
        <span className="font-bold text-sm">₹{product.price}</span>
        <span className="line-through text-gray-400 text-sm ml-2">
          ₹{product.originalPrice}
        </span>
      </div>
    </Link>
  );
};

export default ProductCard;