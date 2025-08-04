import { useEffect, useState } from "react"
import api from "../../../lib/api"
import swal from 'sweetalert';

const useFetchPurchase = () => {
    const [purchaseDetails, setPurchaseDetails] = useState([])
    const [isLoading, setIsLoading] = useState(false)

    useEffect(() => {
        const getPurchase = async () => {
            try {
                setIsLoading(true)
                const res = await api.get(`/api/puchase/${'id'}`)
                setPurchaseDetails(res.data)
            } catch (error: any) {
                swal(error.response.data.message)
            } finally {
                setIsLoading(false)
            }
        }
        getPurchase()
    }, [])
    return { purchaseDetails, isLoading }
}

export default useFetchPurchase