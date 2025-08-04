import { useState } from "react";
import { useAdminProducts, ProductGrid } from "../../features/admin/Product";

const ProductListPage = () => {
  const [page, setPage] = useState(1);
  const [filter, setFilter] = useState<"ALL" | "LOW" | "HIGH" | "RECENT">("ALL");
  const limit = 8;

  const { products, loading, total } = useAdminProducts({ page, limit, filter });
  const totalPages = Math.ceil(total / limit);

  const handleNext = () => {
    if (page < totalPages) setPage((p) => p + 1);
  };

  const handlePrev = () => {
    if (page > 1) setPage((p) => p - 1);
  };

  return (
    <div className="p-6 bg-white min-h-screen">
      <div className="mb-6 flex flex-col md:flex-row gap-4 md:items-center justify-between">
        <input
          type="text"
          placeholder="Search Products..."
          className="w-full md:w-1/2 border rounded-md px-4 py-2"
          disabled
        />
        <select
          value={filter}
          onChange={(e) => {
            setFilter(e.target.value as any);
            setPage(1);
          }}
          className="border rounded-md px-3 py-2"
        >
          <option value="ALL">All Products</option>
          <option value="LOW">Low Stock (&lt; 50)</option>
          <option value="HIGH">High Stock (≥ 100)</option>
          <option value="RECENT">Recently Added</option>
        </select>
      </div>

      <h2 className="text-xl font-semibold mb-4">Manage Products</h2>

      {loading ? (
        <div className="text-center">Loading...</div>
      ) : (
        <>
          <ProductGrid products={products} />
          <div className="flex items-center justify-between mt-6">
            <button
              onClick={handlePrev}
              disabled={page === 1}
              className="px-4 py-2 border rounded disabled:opacity-50"
            >
              Previous
            </button>
            <span>
              Page {page} of {totalPages}
            </span>
            <button
              onClick={handleNext}
              disabled={page === totalPages}
              className="px-4 py-2 border rounded disabled:opacity-50"
            >
              Next
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default ProductListPage;
