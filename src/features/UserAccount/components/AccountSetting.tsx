import { ChevronRight } from "lucide-react"
import { useNavigate } from "react-router-dom"

const AccountSetting = () => {
    const navigate = useNavigate()

    return (
        <div className="my-6">
            <h2 className="text-2xl font-bold  mb-6">AccountSetting</h2>

            <div className="border rounded-lg shadow-lg bg-white">
                {/* Item 1 */}
                <button onClick={() => navigate('/userProfile')} className="p-4 w-full flex justify-between items-center border-b hover:bg-gray-50 cursor-pointer transition">
                    <p className="font-medium text-gray-700">Edit Profile</p>
                    <ChevronRight className="text-gray-400" />
                </button>

                {/* Item 2 */}
                <div onClick={()=>navigate("/login")} className="p-4 flex justify-between items-center border-b hover:bg-gray-50 cursor-pointer transition">
                    <p className="font-medium text-gray-700">Login and setting</p>
                    <ChevronRight className="text-gray-400" />
                </div>
                <div onClick={()=>navigate("/address")} className="p-4 flex justify-between items-center hover:bg-gray-50 cursor-pointer transition">
                    <p className="font-medium text-gray-700">Your Address</p>
                    <ChevronRight className="text-gray-400" />
                </div>
            </div>

        </div>
    )
}

export default AccountSetting