import React from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import OrderCard from "../features/orders/components/OrderCard";
import { useOrders } from "../features/orders/hooks/useOrders";
import type { RootState } from "../store/type";
import HeaderLayout from "../components/layouts/HeaderLayout";

const OrdersPage: React.FC = () => {
  // Fetch orders using your custom hook
  useOrders();

  // Get orders from Redux state
  const orders = useSelector((state: RootState) => state.orders.orders);

  return (
    <HeaderLayout>
      <div className="min-h-screen bg-gray-100">
        <div className="max-w-4xl mx-auto p-6">
          <h1 className="text-3xl font-bold mb-6 text-center">My Orders</h1>

          {orders.length === 0 ? (
            <div className="text-center text-lg text-gray-600">
              No orders found.
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              {orders.map((order) => (
                <Link to={`/order/${order.id}`} key={order.id}>
                  <OrderCard
                    image={order.image}
                    deliveredDate={order.deliveredDate}
                    title={order.title}
                    rating={order.rating}
                    order={order}
                  />
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </HeaderLayout>
  );
};

export default OrdersPage;
