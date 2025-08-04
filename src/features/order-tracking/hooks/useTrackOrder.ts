import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import type { OrderData } from "../type";
import { delay } from "../../admin/auth/hooks/useLogin";
import { mockOrderData } from "../mock-data";

export const useTrackOrder = () => {
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string>("");
    const [data, setData] = useState<OrderData>();

    const { id } = useParams()

    const fetchOrderStatus = async () => {

        if (!id) {
            setError("Page Not Found")
            return;
        }
        try {
            setIsLoading(true);
            setError("");
            // const response = await api.get('/')

            // if (response.status !== 200) {
            //     throw new Error("Failed to fetch order status.");
            // }

            // const data = await response.data;


            // Mocking api 

            await delay(3000)

            setData(mockOrderData);
        } catch (err: any) {
            setError(err.message || "Something went wrong.");
        } finally {
            setIsLoading(false);
        }
    };


    useEffect(() => {
        fetchOrderStatus()
    }, [])

    return {
        isLoading,
        error,
        data,
        refetch: fetchOrderStatus,
    };
};
