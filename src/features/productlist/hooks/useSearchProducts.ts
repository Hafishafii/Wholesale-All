import { useEffect, useState } from "react";
import { type Product } from "../types/Products";

const mockProducts: Product[] = Array.from({ length: 12 }).map((_, i) => ({
  id: `${i}`,
  title: i % 2 === 0 ? "VERSACE anarkali kurthi,s" : "PETER ENGLAND",
  subtitle: "from TrendyWear",
  description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
  price: 2000,
  originalPrice: 4500,
  rating: 5,
  mainImage:
    i % 2 === 0
      ? "https://wittee.in/wp-content/uploads/2022/03/front-622fd2d8e3af8-Butter_Yellow_S_Men_Round.jpg.webp"
      : "https://wittee.in/wp-content/uploads/2022/03/front-622fd2d6f0f00-Mustard_Yellow_S_Men_Round.jpg.webp",
  thumbnails: [
    "https://wittee.in/wp-content/uploads/2022/03/front-622fcd7e3adbc-Navy_Blue_S_Men_Round.jpg.webp",
    "https://wittee.in/wp-content/uploads/2022/03/front-622fd2cfe6041-Melange_Grey_S_Men_Round.jpg",
    "https://wittee.in/wp-content/uploads/2022/03/front-622fd2d8e3af8-Butter_Yellow_S_Men_Round.jpg",
  ],
  color: i % 2 === 0 ? "Red" : "Blue",
  availableColorCount: 6,
  packOf: 1,
  fabric: "Cotton Blend",
  sleeve: "Full Sleeve",
  pattern: "Solid",
  collar: "Spread",
    colorVariants: ["#000000", "#FF0000", "#006400"], // Add this line ✅

}));

export const useSearchProducts = (query: string) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timeout = setTimeout(() => {
      const filtered = mockProducts.filter((product) =>
        product.title.toLowerCase().includes(query.toLowerCase())
      );
      setProducts(filtered);
      setLoading(false);
    }, 500);

    return () => clearTimeout(timeout);
  }, [query]);

  return { products, loading };
};
