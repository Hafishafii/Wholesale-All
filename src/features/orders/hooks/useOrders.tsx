import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { setOrders } from "../slice/orderSlice";
import { sampleOrders } from "../../../data/sampleOrders"; // moved mock data to a separate file

export const useOrders = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(setOrders(sampleOrders));
  }, [dispatch]);
};
