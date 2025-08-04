import React from "react";
import "../../styles/wishlist.css";

interface Product {
  id: number;
  image: string;
}

interface Wishlist {
  id: number;
  name: string;
  products: Product[];
}

interface Props {
  wishlist: Wishlist;
  onEdit: () => void;
  onRemove: () => void;
  onRemoveItem: (productId: number) => void;
  onImageClick: (productId: number) => void;
}

const WishListCollection: React.FC<Props> = ({
  wishlist,
  onEdit,
  onRemove,
  onRemoveItem,
  onImageClick,
}) => {
  const handleScrollMore = () => {
    const container = document.getElementById(`scroll-${wishlist.id}`);
    if (container) {
      container.scrollBy({ left: 200, behavior: "smooth" });
    }
  };

  const maxVisible = 4;
  const visibleProducts = wishlist.products.slice(0, maxVisible);
  const remainingCount = wishlist.products.length - visibleProducts.length;

  return (
    <div className="wishlist-wrapper">
      <div className="wishlist-name-outside">{wishlist.name}</div>

      <div className="wishlist-collection">
        <div className="wishlist-items scrollable-row" id={`scroll-${wishlist.id}`}>
          {wishlist.products.map((product) => (
            <div className="wishlist-item-wrapper" key={product.id}>
              <img
                src={product.image}
                alt="Product"
                className="wishlist-image"
                onClick={() => onImageClick(product.id)}
              />
              <div
                className="remove-icon"
                onClick={() => onRemoveItem(product.id)}
              >
                ×
              </div>
            </div>
          ))}
        </div>

        {remainingCount > 0 && (
          <div className="view-more-indicator" onClick={handleScrollMore}>
            +{remainingCount} more
          </div>
        )}

        <div className="wishlist-actions">
          <button className="edit-button" onClick={onEdit}>
            Edit
          </button>
          <span className="divider">|</span>
          <button className="remove-button" onClick={onRemove}>
            Remove
          </button>
        </div>
      </div>
    </div>
  );
};

export default WishListCollection;
