// import { useEffect, useState } from "react";
// import type{ ProductFormData } from "../types";
// import api from "../../../../lib/api";

// const useAdminProducts = () => {
//   const [products, setProducts] = useState<ProductFormData[]>([]);
//   const [loading, setLoading] = useState<boolean>(true);

//   useEffect(() => {
//     const fetchProducts = async () => {
//       try {
//         const res = await api.get("/api/products/");
//         setProducts(res.data);
//       } catch (err) {
//         console.error("Error fetching admin products:", err);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchProducts();
//   }, []);

//   return { products, loading };
// };

// export default useAdminProducts;


import { useEffect, useState } from "react";
import type { ProductFormData } from "../types";

const dummyProducts: ProductFormData[] = [
  {
    name: "Premium Cotton Shirt",
    images: ["https://picsum.photos/300/200?random=1"],
    sku: "SKU-001",
    type: "Saree",
    wholesalePrice: 499,
    currentStock: 150,
  },
  {
    name: "Designer Handbag",
    images: ["https://picsum.photos/300/200?random=2"],
    sku: "SKU-002",
    type: "Accessories",
    wholesalePrice: 1299,
    currentStock: 80,
  },
  {
    name: "Wireless Earbuds",
    images: ["https://picsum.photos/300/200?random=3"],
    sku: "SKU-003",
    type: "Electronics",
    wholesalePrice: 799,
    currentStock: 10,
  },
  {
    name: "Fitness Tracker Watch",
    images: ["https://picsum.photos/300/200?random=4"],
    sku: "SKU-004",
    type: "Electronics",
    wholesalePrice: 999,
    currentStock: 5,
  },
  // Repeat to simulate more data
  ...Array.from({ length: 20 }, (_, i) => ({
    name: `Sample Product ${i + 5}`,
    images: [`https://picsum.photos/300/200?random=${i + 5}`],
    sku: `SKU-${i + 5}`,
    type: "Category",
    wholesalePrice: 999,
    currentStock: Math.floor(Math.random() * 200),
  })),
];

type StockFilter = "ALL" | "LOW" | "HIGH" | "RECENT";

const useAdminProducts = ({
  page,
  limit,
  filter,
}: {
  page: number;
  limit: number;
  filter: StockFilter;
}) => {
  const [products, setProducts] = useState<ProductFormData[]>([]);
  const [loading, setLoading] = useState(true);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    setLoading(true);

    setTimeout(() => {
      let filtered = [...dummyProducts];

      if (filter === "LOW") {
        filtered = filtered.filter((p) => p.currentStock < 50);
      } else if (filter === "HIGH") {
        filtered = filtered.filter((p) => p.currentStock >= 100);
      } else if (filter === "RECENT") {
        filtered = filtered.sort(
          (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
      }

      setTotal(filtered.length);
      const start = (page - 1) * limit;
      const paginated = filtered.slice(start, start + limit);
      setProducts(paginated);
      setLoading(false);
    }, 600);
  }, [page, limit, filter]);

  return { products, loading, total };
};

export default useAdminProducts;
