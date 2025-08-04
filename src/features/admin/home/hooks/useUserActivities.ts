import { useEffect, useState } from "react";
import { delay } from "../../auth/hooks/useLogin";
import { userActivities } from "../data";

export type UserActivityType = {
    title: string;
    time: string;
}

export type FilterProps = {
    time: string,
    customerName: string,
    orderId: string,
    orderStatus: string,
}

export const useUserActivities = () => {
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string>('')

    const [data, setData] = useState<UserActivityType[]>([])
    const [currentPage, setCurrentPage] = useState<number>(1);
    const [totalPages, setTotalPages] = useState<number>(1);
    const [filters, setFilters] = useState<FilterProps>({
        time: "",
        customerName: "",
        orderId: "",
        orderStatus: "",
    });

    const fetchUserActivities = async (page: number) => {
        try {
            setIsLoading(true);
            setError("");
            // const response = await api.get('/')

            // if (response.status !== 200) {
            //     throw new Error("Failed to fetch user activities.");
            // }

            // const data = await response.data;


            // Mocking api 

            console.log("Fetching page no:", page)
            console.log("Applied filters:", filters)
            await delay(3000)

            setData(userActivities.data);
            setCurrentPage(userActivities.currentPage)
            setTotalPages(userActivities.totalPages)
        } catch (err: any) {
            setError(err.message || "Something went wrong.");
        } finally {
            setIsLoading(false);
        }
    }


    useEffect(() => {
        fetchUserActivities(currentPage)
    }, [currentPage])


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
        refetch: () => fetchUserActivities(currentPage),
        setFilters,
        filters,
        applyFilters: () => fetchUserActivities(1)
    }
}