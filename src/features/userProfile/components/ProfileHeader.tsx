import { CircleUser } from "lucide-react"
import { useState } from "react"

const ProfileHeader = () => {
    const [toggleSwitch, setToggleSwitch] = useState<boolean>(false)
    console.log(toggleSwitch);
    
    return (
        <div className="shadow-[1px_3px_3px_rgb(0,0,0,0.1),inset_0_1px_3px_rgb(0,0,0,0.1)] p-4 rounded-lg">
            <div className="flex gap-4 border-b px-2 py-6 items-center ">
                <div className="overflow-hidden w-15 h-15 rounded-full flex justify-center items-center bg-blue-950">
                    <span className="text-white"> <CircleUser width={30} /></span>
                </div>
                <p className="text-2xl font-semibold">Nova Textiles</p>
            </div>
            <div className="p-2 ">
                <div className="flex items-center justify-between my-4">
                    <p className="font-semibold text-lg">Active Status</p>
                    <div onClick={() => setToggleSwitch(!toggleSwitch)} className={`w-14 h-7 border rounded-full ${toggleSwitch ? 'bg-red-600' : "bg-gray-500"}`} >
                        <div className={`bg-white w-7 h-7 border rounded-full ${toggleSwitch ? "translate-x-8" : "translate-x-0"}`}>
                        </div>
                    </div>
                </div>
                <div className="flex items-center justify-between">
                    <p className="font-semibold text-lg">Since</p>
                    <p>March 2024</p>
                </div>
            </div>
        </div>

    )
}

export default ProfileHeader