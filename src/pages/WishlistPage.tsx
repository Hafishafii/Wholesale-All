
import "../styles/wishlist.css";
import WishlistForm from "../features/wishlist/WishListForm";
import StackHeaderLayout from "../components/layouts/StackHeaderLayout";
const WishlistPage = () => {
  return (
    <StackHeaderLayout title="Your Wishlist">
      <WishlistForm />
    </StackHeaderLayout>
  );
};

export default WishlistPage;
