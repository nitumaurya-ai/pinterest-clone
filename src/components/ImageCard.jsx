import { FaHeart, FaRegHeart, FaBookmark } from "react-icons/fa"
import { motion } from "framer-motion"

function ImageCard({
  item,
  setSelectedImage,
  likedImages,
  savedImages,
  toggleLike,
  toggleSave,
}) {

  const isLiked = likedImages.includes(item.id)
  const isSaved = savedImages.includes(item.id)

  return (
  <motion.div
  className="mb-6 break-inside-avoid"
  initial={{ opacity: 0, y: 40 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.5 }}
>

      <div className="relative group overflow-hidden rounded-2xl cursor-pointer">

        {/* Image */}
        <img
          onClick={() => setSelectedImage(item)}
          src={item.image}
          alt={item.title}
          style={{ height: item.height }}
       className="w-full object-cover rounded-2xl group-hover:scale-110 duration-500"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 duration-300 flex flex-col justify-between p-4">

          {/* Top Buttons */}
          <div className="flex justify-end gap-3">

            {/* Like */}
            <button
              onClick={() => toggleLike(item.id)}
              className="bg-black/50 p-3 rounded-full"
            >
              {isLiked ? (
                <FaHeart className="text-red-500 text-xl" />
              ) : (
                <FaRegHeart className="text-white text-xl" />
              )}
            </button>

            {/* Save */}
            <button
              onClick={() => toggleSave(item.id)}
              className={`px-4 py-2 rounded-full font-semibold ${
                isSaved
                  ? "bg-red-500"
                  : "bg-white text-black"
              }`}
            >
              {isSaved ? "Saved" : "Save"}
            </button>

          </div>

          {/* Bottom */}
          <div className="flex justify-between items-center">

            <h2 className="text-lg font-semibold">
              {item.title}
            </h2>

            <FaBookmark className="text-white text-xl" />

          </div>

        </div>

      </div>

</motion.div>
  )
}

export default ImageCard