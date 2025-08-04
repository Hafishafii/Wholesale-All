import React from "react";

interface Props {
  image: string;
}

const WishlistItem: React.FC<Props> = ({ image }) => {
  return (
    <div className="wishlist-item">
      <img src={image} alt="Product" className="wishlist-image" />
    </div>
  );
};

export default WishlistItem;
