import { useEffect, useState } from "react"
import api from "../../../lib/api"
import { useNavigate } from "react-router-dom"
import swal from 'sweetalert';
import { useForm } from "react-hook-form"

type Inputs = {
    ownerName: string
    storeName: string
    email: string
    gst: string
    phoneNumber: string
    address: string
}

const useFetchProfile = () => {
    const [isLoading, setIsLoading] = useState(false)
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm<Inputs>()

    const navigate = useNavigate()

    useEffect(() => {
        const getProfile = async () => {
            try {
                setIsLoading(true)
                const { data } = await api.get(`/api/profile/${'id'}`)
                reset({
                    ownerName: data?.ownerName || "",
                    storeName: data?.storeName || "",
                    gst: data?.gst || "",
                    email: data?.email || "",
                    phoneNumber: data?.phoneNumber || "",
                    address: data?.address || ""
                })

            } catch (error: any) {
                console.log(error);
                swal(error.response.data.message)
            } finally {
                setIsLoading(false)
            }
        }
        getProfile()
    }, [reset])


    const handleSave = async (data: any) => {
        try {
            setIsLoading(true)
            await api.put(`/api/update/${'id'}/${data}`)
            swal("product Added Successfully")

        } catch (error: any) {
            swal(error.response.data.message)

        } finally {
            setIsLoading(false)
        }

    }
    return { handleSave, handleSubmit, register, navigate, errors, isLoading }
}

export default useFetchProfile