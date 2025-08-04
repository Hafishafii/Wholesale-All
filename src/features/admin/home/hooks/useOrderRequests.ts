import { useEffect, useState } from "react";
import { delay } from "../../auth/hooks/useLogin";
import { orderRequest } from "../data";
import type { FilterProps } from "./useUserActivities";

export type UserActivityType = {
    title: string;
    description: string;
}

export const useOrderRequests = () => {
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string>('');
    const [data, setData] = useState<UserActivityType[]>([]);
    const [currentPage, setCurrentPage] = useState<number>(1);
    const [totalPages, setTotalPages] = useState<number>(1);
    const [filters, setFilters] = useState<FilterProps>({
        time: "",
        customerName: "",
        orderId: "",
        orderStatus: "",
    });

    const fetchOrderRequests = async (page: number = 1) => {
        try {
            setIsLoading(true);
            setError("");

            console.log("Fetching page no: ", page)
            console.log("Filter options: ", filters)
            await delay(1000);

            setCurrentPage(orderRequest.currentPage)
            setData(orderRequest.data);
            setTotalPages(orderRequest.totalPages);
        } catch (err: any) {
            setError(err.message || "Something went wrong.");
        } finally {
            setIsLoading(false);
        }
    }

    useEffect(() => {
        fetchOrderRequests(currentPage);
    }, [currentPage]);

    return {
        isLoading,
        error,
        data,
        currentPage,
        totalPages,
        hasNextPage: currentPage < totalPages,
        hasPrevPage: currentPage > 1,
        setPage: setCurrentPage,
        nextPage: () => setCurrentPage((p) => Math.min(p + 1, totalPages)),
        prevPage: () => setCurrentPage((p) => Math.max(p - 1, 1)),
        refetch: () => fetchOrderRequests(currentPage),
        filters,
        setFilters,
        applyFilters: () => fetchOrderRequests(1)
    }
}
