import { Routes, Route } from "react-router-dom";
import ProtectedRoute from "./ProtectedRoute";
import {
  Address,
  BestSale,
  CartPage,
  Checkout,
  CustomizeYourOrder,
  EditProfile,
  Home,
  Login,
  NotFound,
  Notifications,
  OrderDetailsPage,
  OrderPage,
  ProductDetailsPage,
  ProductList,
  Purchase,
  Register,
  Reorder,
  UserAccount,
  UserProfile,
} from "../pages";
import AdminOnlyRoute from "./AdminOnlyRoute";
import {
  AccountDetails,
  AddProductPage,
  AdminHome,
  AdminLogin,
  AdminProfilePage,
  ChangePassword,
  EditProfile as AdminEditProfile,
  NotificationPage,
  OrderDetailsPage as AdminOrderDetailsPage,
  OrderRequestsPage,
  NotFound as AdminNotFound,
} from "../pages/admin";
import OrderTrack from "../pages/OrderTrack";
import PaymentSuccessPage from "../features/payment/PaymentSuccessPage";
import ForgotPasswordPage from "../pages/ForgotPasswordPage";
import WishlistPage from "../pages/WishlistPage";
import ChangePasswordPage from "../pages/ChangePasswordPage";
import EnterOTPPage from "../pages/EnterOTPPage";
import HelpDeskPage from "../pages/HelpDeskPage";
import FAQPage from "../pages/FAQPage";
import ResetNewPasswordPage from "../pages/ResetNewPasswordPage";
import AddressPage from "../pages/AddressPage";
import WishlistView from "../pages/WishlistView";

import AdminProductListPage from "../pages/admin/ProductListPage";


const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/forgot_password" element={<ForgotPasswordPage />} />
      <Route path="/register" element={<Register />} />

      <Route element={<ProtectedRoute />}>
        <Route path="/products" element={<ProductList />} />
        <Route path="/orders" element={<OrderPage />} />
        <Route path="/order/:id" element={<OrderDetailsPage />} />

        <Route path="/cart" element={<CartPage />} />
        <Route path="/product/:id" element={<ProductDetailsPage />} />
        <Route path="/notifications" element={<Notifications />} />
        <Route path="/customize-order" element={<CustomizeYourOrder />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/address/edit" element={<Address />} />
        <Route path="/bestsale" element={<BestSale />} />
        <Route path="/paymentsuccess" element={<PaymentSuccessPage />} />
        <Route path="/order/track/:id" element={<OrderTrack />} />
        <Route path="/wishlist" element={<WishlistPage />} />
        <Route path="/enter-otp" element={<EnterOTPPage />} />
        <Route path="/faqs" element={<FAQPage />} />
        <Route path="/reset-password" element={<ResetNewPasswordPage />} />
        <Route path="/address" element={<AddressPage />} />
        <Route path="/wishlist/:id" element={<WishlistView />} />
        <Route path="/account" element={<UserAccount />} />
        <Route path="/purchase" element={<Purchase />} />
        <Route path="/reorder" element={<Reorder />} />
        <Route path="/profile" element={<UserProfile />} />
        <Route path="/profile/edit" element={<EditProfile />} />
        <Route
          path="/profile/change-password"
          element={<ChangePasswordPage />}
        />
        <Route path="/help-desk" element={<HelpDeskPage />} />
      </Route>

      {/* ADMIN ROUTES  */}
      <Route path="/admin/login" element={<AdminLogin />} />

      <Route path="/admin/*" element={<AdminOnlyRoute />}>
        <Route index element={<AdminHome />} />
        <Route path="products" element={<AdminProductListPage />} />
        <Route path="notifications" element={<NotificationPage />} />
        <Route path="add-product" element={<AddProductPage />} />
        <Route path="orders" element={<OrderRequestsPage />} />
        <Route path="orders/:id" element={<AdminOrderDetailsPage />} />
        <Route path="profile" element={<AdminProfilePage />} />
        <Route path="profile/edit" element={<AdminEditProfile />} />
        <Route path="profile/change-password" element={<ChangePassword />} />
        <Route path="profile/details" element={<AccountDetails />} />
        <Route path="*" element={<AdminNotFound />} />
      </Route>
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default AppRoutes;
