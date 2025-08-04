import { useState } from "react"
import { delay } from "../../auth/hooks/useLogin";
import type z from "zod";
import type { profileSchema } from "../utils/schema";
import toast from "react-hot-toast";




export const useUpdateProfile = () => {
    const [isUpdating, setIsUpdating] = useState<boolean>(false);
    const [error, setError] = useState<string>('')

    const updateProfile = async (data: z.infer<typeof profileSchema>) => {
        const toastId = toast.loading("Updating profile...");
        try {
            setIsUpdating(true);
            setError("");

            console.log("data === ", data);


            await delay(3000);

            // throw new Error("Failed to update");
            toast.success("Profile updated.", { id: toastId });
        } catch (err: any) {
            setError(err.message || "Something went wrong.");
            toast.error(err.message || "Something went wrong.", { id: toastId });
        } finally {
            setIsUpdating(false);
        }
    }
    return {
        updateProfile,
        error,
        isUpdating
    }

}