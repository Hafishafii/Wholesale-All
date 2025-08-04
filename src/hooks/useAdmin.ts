import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../store/type";
import { setAdmin, setError, setLoading } from "../slices/adminAuthSlice";
import { adminData } from "../features/admin/auth/data";


export const useAdmin = () => {
    const dispatch = useDispatch();
    const { admin, loading,checked } = useSelector((state: RootState) => state.admin);

    useEffect(() => {
        const checkAuth = async () => {
            console.log("Checking...")
            dispatch(setLoading(true));
            try {
                // const res = await api.get("/auth/refresh", { withCredentials: true });

                const res: any = await new Promise((resolve) =>
                    setTimeout(() => resolve({ data: adminData }), 100)
                );

                const data = res.data;

                if (data?.user && data?.accessToken) {
                    localStorage.setItem("adminAccessToken", data.accessToken);
                    dispatch(setAdmin(data.user));
                }
                else {
                    throw Error("Unauthorised")
                }
            } catch (err: any) {
                dispatch(setAdmin(null));
                dispatch(setError(err.response?.data?.message || "Not authenticated"));
            } finally {
                dispatch(setLoading(false));
            }
        };
        
        if(!checked){
            checkAuth()
        }
    }, []);

    return { admin, loading, checked };
};