// src/pages/ProductDetailsPage.tsx
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import ProductDetails from "../features/productlist/components/ProductDetails";
import { dummyProducts } from "../data/product";
import { type Product } from "../features/productlist/types/Products";
import HeaderLayout from "../components/layouts/HeaderLayout";

const ProductDetailsPage = () => {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<Product | null>(null);

  useEffect(() => {
    const found = dummyProducts.find((p) => p.id === id);
    setProduct(found ?? null);
  }, [id]);

  if (!product)
    return (
      <HeaderLayout>
        <div className="min-h-screen bg-gray-100">
          <div className="flex items-center justify-center h-full">
            <div className="text-center text-gray-600">Product not found</div>
          </div>
        </div>
      </HeaderLayout>
    );

  return (
    <HeaderLayout>
      <div className="min-h-screen bg-gray-100">
        <div className="max-w-5xl mx-auto bg-white shadow-md rounded-2xl p-6 mt-8">
          <ProductDetails product={product} />
        </div>
      </div>
    </HeaderLayout>
  );
};

export default ProductDetailsPage;
