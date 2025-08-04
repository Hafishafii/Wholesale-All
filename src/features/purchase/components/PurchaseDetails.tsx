import { useState } from "react";
import { IoStar, IoStarOutline } from "react-icons/io5"
import RatingModal from "./RatingModal";

const PurchaseDetails = ({ item }: any) => {
    const [isOpen, setIsOpen] = useState(false);
    const [rating, setRating] = useState(0);
    const [hover, setHover] = useState(0);
    const [description, setDescription] = useState("");

    const handleSubmit = () => {
        // rating review api call
        console.log("Rating submitted:", { rating, description });
        setIsOpen(false);
        setRating(0);
        setDescription("");
    };
    return (
        <>
            <div onClick={() => setIsOpen(true)} className="p-4 flex gap-2 bg-gray-200 rounded-md">
                <img src="https://th.bing.com/th/id/R.19977682d88170b37032e7421e4b1656?rik=Dv7pQNMvYVH6CA&riu=http%3a%2f%2fpluspng.com%2fimg-png%2fshirt-png-hd-dress-shirt-png-image-dress-shirt-png-914.png&ehk=n8JoHBJIDOiOJwR9fAHFdGztHWIcTsZ3QjrTbwparoY%3d&risl=&pid=ImgRaw&r=0" alt="" className="w-34 h-34 shadow-lg p-2  object-cover rounded-lg" />
                <div className="flex flex-col gap-2 p-2 w-full">
                    <p className="text-xl mb-4 break-words">{item?.name || "dsdaaaaaaaaaa"} </p>
                    <div className="flex gap-2 text-yellow-500">
                        {Array(5)
                            .fill(0)
                            .map((_, i) =>
                                i < rating ? (
                                    <IoStar key={i} size={24} />
                                ) : (
                                    <IoStarOutline key={i} size={24} />
                                )
                            )}
                    </div>
                </div>
            </div>

            {/* Modal */}
            {
                isOpen && (
                    <RatingModal
                        setDescription={setDescription}
                        hover={hover}
                        setHover={setHover}
                        handleSubmit={handleSubmit}
                        description={description}
                        rating={rating}
                        setRating={setRating}
                        setIsOpen={setIsOpen}
                    />
                )
            }
        </>
    )
}

export default PurchaseDetails