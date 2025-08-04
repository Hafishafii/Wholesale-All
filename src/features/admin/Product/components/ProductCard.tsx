import type{ ProductFormData } from "../../Product/types";

interface Props {
  product: ProductFormData;
}

const ProductCard = ({ product }: Props) => {
  return (
    <div className="border rounded-lg p-3 shadow-sm w-full bg-white">
      <img
        src={product.images[0]}
        alt={product.name}
        className="w-full h-40 object-cover rounded-md"
      />
      <div className="mt-2">
        <p className="text-sm font-semibold">{product.name}</p>
        <p className="text-xs text-gray-500">₹{product.wholesalePrice}</p>
        <span
          className={`inline-block px-2 py-0.5 text-xs mt-1 rounded bg-green-100 text-green-800`}
        >
          In Stock: {product.currentStock}
        </span>
        <div className="flex justify-between mt-2 text-sm text-gray-600">
          <span>{product.type}</span>
          <span>{product.sku}</span>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
