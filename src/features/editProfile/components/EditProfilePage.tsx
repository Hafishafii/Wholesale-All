import { Button } from "../../../components/ui/button"
import { Input } from "../../../components/ui/input"
import useFetchProfile from "../hooks/useFetchProfile"
import Loading from "./Loading"



const EditProfilePage = () => {
    const { handleSave, handleSubmit, register, errors, isLoading } = useFetchProfile()



    return (
        <>
            {
                isLoading ?
                    <Loading />
                    :
                    (
                        <div className="w-full bg-gray-100">
                            <div className="flex justify-center items-center max-w-[800px] mx-auto p-10 bg-gray-100">
                                <div className="w-full">
                                    {/* <button onClick={() => { navigate("/profile") }} className="mb-4 flex gap-2 items-center">
                                        <ChevronLeft />
                                        <span className="font-semibold text-xl">Profile</span>
                                    </button> */}

                                    <form onSubmit={handleSubmit(handleSave)} className=" w-full bg-white rounded-lg p-4 border">
                                        {/* Owner Name */}
                                        <div className="mb-6">
                                            <label htmlFor="" className="font-semibold" >Owner Name</label>
                                            <Input type="text"
                                                placeholder="Enter Name"
                                                className="w-full border px-2 py-6 mt-1 rounded-md"
                                                {...register("ownerName", {
                                                    required: {
                                                        value: true,
                                                        message: "Name is Required"
                                                    },
                                                    maxLength: {
                                                        value: 20,
                                                        message: "Maximum 20 characters"
                                                    }
                                                })}
                                            />
                                            {errors.ownerName?.message &&
                                                <p className="text-red-600">{errors.ownerName.message} </p>}
                                        </div>

                                        {/* Store Name */}
                                        <div className="mb-6">
                                            <label htmlFor="" className="font-semibold">Store Name</label>
                                            <Input type="text"
                                                placeholder="Store Name"
                                                className="w-full border px-2 py-6 mt-1 rounded-md"
                                                {...register("storeName", {
                                                    required: {
                                                        value: true,
                                                        message: "Invalid Store Name"
                                                    },
                                                    maxLength: {
                                                        value: 20,
                                                        message: "Maximum 20 characters"
                                                    }
                                                })}
                                            />
                                            {errors.storeName?.message &&
                                                <p className="text-red-600">{errors.storeName.message} </p>}

                                        </div>

                                        {/* GST Name */}
                                        <div className="mb-6">
                                            <label htmlFor="" className="font-semibold">GST Name</label>
                                            <Input type="text"
                                                placeholder="Enter GST"
                                                className="w-full border px-2 py-6 mt-1 rounded-md"
                                                {...register("gst", {
                                                    required: {
                                                        value: true,
                                                        message: "GST is Required"
                                                    }
                                                })}
                                            />
                                            {errors.gst?.message &&
                                                <p className="text-red-600">{errors.gst.message} </p>}

                                        </div>

                                        {/* Email */}
                                        <div className="mb-6">
                                            <label htmlFor="" className="font-semibold">Email</label>
                                            <Input type="email"
                                                placeholder="Enter Email"
                                                className="w-full border px-2 py-6 mt-1 rounded-md"
                                                {...register("email", {
                                                    required: {
                                                        value: true,
                                                        message: "Invalid Email Address"
                                                    }
                                                })}
                                            />
                                            {errors.email?.message &&
                                                <p className="text-red-600">{errors.email.message} </p>}

                                        </div>

                                        {/* Phone Number */}
                                        <div className="mb-6">
                                            <label htmlFor="" className="font-semibold">Phone Number</label>
                                            <Input type="number"
                                                placeholder="Enter Phone Number"
                                                className="w-full border px-2 py-6 mt-1 rounded-md"
                                                {...register("phoneNumber", {
                                                    required: {
                                                        value: true,
                                                        message: "Phone Number is Required"
                                                    },
                                                    pattern: {
                                                        value: /^[0-9]{10}$/,
                                                        message: "Enter a valid 10-digit number"
                                                    }
                                                })}
                                            />
                                            {errors.phoneNumber?.message &&
                                                <p className="text-red-600">{errors.phoneNumber.message} </p>}

                                        </div>

                                        {/* Address */}
                                        <div className="mb-6">
                                            <label htmlFor="" className="font-semibold">Address</label>
                                            <textarea
                                                placeholder="Enter Address"
                                                className="w-full min-h-[150px] max-h-[150px] h-[150px] overflow-auto border px-2 py-4 mt-1 rounded-md"
                                                {...register("address", {
                                                    required: {
                                                        value: true,
                                                        message: "Address is Required"
                                                    },
                                                    maxLength: {
                                                        value: 300,
                                                        message: "Maximum 300 characters"
                                                    }
                                                })}
                                            />
                                            {errors.address?.message &&
                                                <p className="text-red-600">{errors.address.message} </p>}

                                        </div>

                                        <Button type="submit" className="bg-blue-950 text-white text-xl w-full py-6 px-4 rounded-xl">
                                            {isLoading ? "Submitting" : "Submit"}
                                        </Button>
                                    </form>
                                </div>
                            </div>

                        </div>
                    )
            }
        </>
    )

}

export default EditProfilePage