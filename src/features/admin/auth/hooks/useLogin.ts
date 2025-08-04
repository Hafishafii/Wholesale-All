import { useDispatch } from "react-redux";
import { setAdmin, setLoading } from "../../../../slices/adminAuthSlice";
import { adminData } from "../data";
import { useState } from "react";

type LoginDataType = {
    email: string;
    password: string;
}
export const delay = (ms: number) =>
    new Promise<void>((resolve) => setTimeout(resolve, ms));


export const useLogin = () => {
    const dispatch = useDispatch()
    const [error, setError] = useState<string>('')

    const handleLogin = async (data: LoginDataType) => {

        if (!data?.email || !data?.password) {
            setError("Email and password are required")
            return;
        }

        try {
            setError('')
            dispatch(setLoading(true))

            delay(2000)

            dispatch(setAdmin(adminData))
        } catch (error) {
            setError("Login failed.")
        } finally {
            dispatch(setLoading(false))
        }
    }


    return {
        error,
        handleLogin
    }

}