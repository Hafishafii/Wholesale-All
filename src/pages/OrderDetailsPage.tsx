import React, { useEffect } from "react";
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import OrderDetails from "../features/orders/components/OrderDetails";
import { sampleOrders } from "../data/sampleOrders";
import { setOrders } from "../features/orders/slice/orderSlice";
import type { RootState } from "../store/type";
import HeaderLayout from "../components/layouts/HeaderLayout";

const OrderDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const dispatch = useDispatch();
  const orders = useSelector((state: RootState) => state.orders.orders);

  useEffect(() => {
    if (orders.length === 0) {
      dispatch(setOrders(sampleOrders));
    }
  }, [dispatch, orders]);

  const order = orders.find((o) => o.id === id);

  if (!order) return;

  return (
    <HeaderLayout>
      <div className="min-h-screen bg-gray-100 p-4">
        <OrderDetails order={order} />
      </div>
    </HeaderLayout>
  );
};

export default OrderDetailsPage;
