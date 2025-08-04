import React, { useState } from "react";
import Swal from "sweetalert2";
import WishListCollection from "./WishListCollection";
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

const WishlistForm: React.FC = () => {
  const [wishlists, setWishlists] = useState<Wishlist[]>([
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
    {
      id: 2,
      name: "New list",
      products: [
        { id: 14, image: "/assets/shirt1.png" },
        { id: 15, image: "/assets/shirt2.png" },
        { id: 16, image: "/assets/shirt3.png" },
      ],
    },
    {
      id: 3,
      name: "Name",
      products: [
        { id: 17, image: "/assets/shirt1.png" },
        { id: 18, image: "/assets/shirt2.png" },
      ],
    },
  ]);

  const handleRemove = async (id: number) => {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "This will remove the entire wishlist collection.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, remove it!",
    });

    if (result.isConfirmed) {
      setWishlists((prev) => prev.filter((list) => list.id !== id));
      Swal.fire("Removed!", "The wishlist has been removed.", "success");
    }
  };

  const handleRemoveItem = async (wishlistId: number, productId: number) => {
    const result = await Swal.fire({
      title: "Remove Item?",
      text: "Do you want to remove this item from wishlist?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, remove it!",
    });

    if (result.isConfirmed) {
      setWishlists((prev) =>
        prev.map((list) =>
          list.id === wishlistId
            ? {
                ...list,
                products: list.products.filter((p) => p.id !== productId),
              }
            : list
        )
      );
      Swal.fire("Removed!", "Item removed from wishlist.", "success");
    }
  };

  const handleEdit = async (id: number, currentName: string) => {
    const { value: newName } = await Swal.fire({
      title: "Edit Wishlist Name",
      html: `<input type="text" id="wishlist-name" class="swal2-input" placeholder="Enter new name" value="${currentName}" />`,
      showCancelButton: true,
      confirmButtonText: "Save",
      cancelButtonText: "Cancel",
      focusConfirm: false,
      preConfirm: () => {
        const input = (
          document.getElementById("wishlist-name") as HTMLInputElement
        ).value;
        if (!input || input.trim() === "") {
          Swal.showValidationMessage("Please enter a valid name");
          return null;
        }
        return input.trim();
      },
    });

    if (newName) {
      setWishlists((prev) =>
        prev.map((list) => (list.id === id ? { ...list, name: newName } : list))
      );

      Swal.fire({
        icon: "success",
        title: "Updated!",
        text: "Wishlist name updated.",
        showConfirmButton: false,
        timer: 1500,
      });
    }
  };

  const handleCreateNew = async () => {
    const { value: name } = await Swal.fire({
      title: "Create New Collection",
      input: "text",
      inputLabel: "Collection Name",
      inputPlaceholder: "Enter collection name",
      showCancelButton: true,
    });

    if (name && name.trim() !== "") {
      const newId = Date.now();
      setWishlists((prev) => [
        ...prev,
        {
          id: newId,
          name: name.trim(),
          products: [],
        },
      ]);
      Swal.fire("Created!", "New wishlist created.", "success");
    }
  };

  const handleImageClick = (productId: number) => {
    window.location.href = `/product/${productId}`;
  };

  return (
    <div className="wishlist-form custom-scrollbar">
      <h2 className="wishlist-heading">Wishlist</h2>

      {wishlists.map((wishlist) => (
        <WishListCollection
          key={wishlist.id}
          wishlist={wishlist}
          onEdit={() => handleEdit(wishlist.id, wishlist.name)}
          onRemove={() => handleRemove(wishlist.id)}
          onRemoveItem={(productId) => handleRemoveItem(wishlist.id, productId)}
          onImageClick={handleImageClick}
        />
      ))}

      <div style={{ textAlign: "center", marginTop: "2rem" }}>
        <button className="create-button" onClick={handleCreateNew}>
          + Create a new collection
        </button>
      </div>
    </div>
  );
};

export default WishlistForm;
