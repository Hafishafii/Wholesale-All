import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../store/type";
import { setUser, setError, setLoading } from "../slices/userAuthSlice";
import { adminData } from "../features/admin/auth/data";


export const useUser = () => {
    const dispatch = useDispatch();
    const { user, loading, checked } = useSelector((state: RootState) => state.user);

    useEffect(() => {
        const checkAuth = async () => {
            console.log("Checking...User")
            dispatch(setLoading(true));
            try {
                // const res = await api.get("/auth/refresh", { withCredentials: true });

                const res: any = await new Promise((resolve) =>
                    setTimeout(() => resolve({ data: adminData }), 100)
                );

                const data = res.data;

                if (data?.user && data?.accessToken) {
                    localStorage.setItem("accessToken", data.accessToken);
                    dispatch(setUser(data.user));
                }
                else {
                    throw Error("Unauthorised")
                }
            } catch (err: any) {
                dispatch(setUser(null));
                dispatch(setError(err.response?.data?.message || "Not authenticated"));
            } finally {
                dispatch(setLoading(false));
            }
        };

        if (!checked) {
            checkAuth()
        }
    }, []);

    return { user, loading, checked };
};