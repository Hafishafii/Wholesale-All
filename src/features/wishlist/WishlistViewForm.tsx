import React from "react";
import { useParams } from "react-router-dom";
import "../../styles/wishlist.css";

const dummyWishlists = [
 {
      id: 1,
      name: "Private",
      products: [
        { id: 1, image: "/assets/shirt1.png" },
        { id: 2, image: "/assets/shirt2.png" },
        { id: 3, image: "/assets/shirt3.png" },
        { id: 4, image: "/assets/shirt4.png" },
        { id: 5, image: "/assets/shirt5.png" },
        { id: 6, image: "/assets/shirt6.png" },
        { id: 7, image: "/assets/shirt7.png" },
        { id: 8, image: "/assets/shirt8.png" },
        { id: 9, image: "/assets/shirt9.png" },
        { id: 10, image: "/assets/shirt10.png" },
        { id: 11, image: "/assets/shirt11.png" },
        { id: 12, image: "/assets/shirt12.png" },
        { id: 13, image: "/assets/shirt13.png" },
      ],
    },
];

const WishlistViewForm: React.FC = () => {
  const { id } = useParams();
  const wishlist = dummyWishlists.find((w) => w.id === Number(id));

  if (!wishlist) return <p>Wishlist not found.</p>;

  return (
    <div className="wishlist-view-page">
      <div className="wishlist-header-view">
        <h2>{wishlist.name}</h2>
      </div>
      <div className="wishlist-grid">
        {wishlist.products.map((product) => (
          <div key={product.id} className="wishlist-item-box">
            <img src={product.image} alt={`Product ${product.id}`} className="wishlist-product-image" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default WishlistViewForm;
