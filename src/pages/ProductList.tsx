// src/pages/ProductList.tsx
import { useState } from "react";
// import { ArrowLeft, Search } from "lucide-react";
// import { useNavigate } from "react-router-dom";
import ProductCard from "../features/productlist/components/ProductCard";
import { useSearchProducts } from "../features/productlist/hooks/useSearchProducts";
import HeaderLayout from "../components/layouts/HeaderLayout";

const ProductList = () => {
  // const navigate = useNavigate();
  const [query, _setQuery] = useState("");
  const { products, loading } = useSearchProducts(query);

  return (
    <HeaderLayout>
      <div className="bg-gray-100 min-h-screen">
        <div className="p-4 max-w-6xl mx-auto">
          <div className="flex items-center gap-2 mb-6">
            {/* <button
            onClick={() => navigate(-1)}
            className="p-2 rounded-full hover:bg-gray-200"
          >
            <ArrowLeft />
          </button> */}

            <div className="relative flex-1">
              {/* <input
              type="text"
              placeholder="Search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-full border border-gray-300 focus:outline-none"
            /> */}
              {/* <Search className="absolute left-3 top-2.5 text-gray-400" size={18} /> */}
            </div>
          </div>

          {loading ? (
            <p>Loading products...</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
    </HeaderLayout>
  );
};

export default ProductList;
