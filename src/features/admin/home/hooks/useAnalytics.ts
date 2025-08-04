import { useEffect, useState } from "react";
import { delay } from "../../auth/hooks/useLogin";
import { analytics } from "../data";

export type AnalysticsType = {
    label: string;
    value: number;
}

export const useAnalytics = () => {
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string>('')
    const [data, setData] = useState<AnalysticsType[]>([])

    const fetchAnalytics = async () => {
        try {
            setIsLoading(true);
            setError("");
            // const response = await api.get('/')

            // if (response.status !== 200) {
            //     throw new Error("Failed to fetch analytics.");
            // }

            // const data = await response.data;


            // Mocking api 

            await delay(3000)

            setData(analytics);
        } catch (err: any) {
            setError(err.message || "Something went wrong.");
        } finally {
            setIsLoading(false);
        }
    }


    useEffect(() => {
        fetchAnalytics()
    }, [])


    return {
        isLoading,
        error,
        refetch: fetchAnalytics,
        data
    }
}