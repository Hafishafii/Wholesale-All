import PurchaseDetails from "./PurchaseDetails"
import Loading from "./Loading"
import useFetchPurchase from "../hooks/useFetchPurchase"
const PurchasePage = () => {
    const { purchaseDetails, isLoading } = useFetchPurchase()

    return (
        <>
            {
                isLoading ?
                    <Loading />
                    :
                    (
                        <div className="p-6 bg-gray-100 h-screen">
                            <div className="max-w-[1000px] mx-auto">
                                <h2 className="my-8 text-3xl font-bold">View Your Purchases</h2>
                                <div className="flex flex-col gap-4">
                                    {
                                        purchaseDetails &&
                                        purchaseDetails?.map((item: any) => (
                                            <PurchaseDetails key={item?.id} item={item} />
                                        ))
                                    }
                                </div>
                            </div>
                        </div>
                    )
            }
        </>
    )
}

export default PurchasePage