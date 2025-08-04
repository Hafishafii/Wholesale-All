import { useEffect, useState } from "react"
import { delay } from "../../auth/hooks/useLogin";
import { profileData } from "../mock-data";


export type ProfileData = {
    name: string;
    position: string;
    companyname: string;
    email: string;
    phone: string;
    bio: string;
    profile_pic: string;
}

export const useProfile = () => {
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string>('')
    const [data, setData] = useState<ProfileData>()

    const fetchAdminProfile = async () => {
        try {
            setIsLoading(true);
            setError("");
            // const response = await api.get('/')

            // if (response.status !== 200) {
            //     throw new Error("Failed to fetch profile data.");
            // }

            // const data = await response.data;


            // Mocking api 

            await delay(3000)

            setData(profileData);
        } catch (err: any) {
            setError(err.message || "Something went wrong.");
        } finally {
            setIsLoading(false);
        }
    }


    useEffect(() => {
        fetchAdminProfile()
    }, [])

    return {
        data,
        refetch: fetchAdminProfile,
        error,
        isLoading
    }

}