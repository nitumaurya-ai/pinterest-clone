import { FaDownload, FaTimes } from "react-icons/fa"
import { motion } from "framer-motion"

function ImageModal({ selectedImage, setSelectedImage }) {

  if (!selectedImage) return null

  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">

      {/* Modal Box */}
      
<motion.div
  className="bg-[#1f2937] rounded-3xl overflow-hidden max-w-4xl w-full relative"
  initial={{ scale: 0.7, opacity: 0 }}
  animate={{ scale: 1, opacity: 1 }}
  transition={{ duration: 0.3 }}
>

        {/* Close Button */}
        <button
          onClick={() => setSelectedImage(null)}
          className="absolute top-4 right-4 bg-black/50 p-3 rounded-full text-white z-10"
        >
          <FaTimes />
        </button>

        {/* Image */}
        <img
          src={selectedImage.image}
          alt={selectedImage.title}
          className="w-full max-h-[80vh] object-cover"
        />

        {/* Content */}
        <div className="p-6 flex items-center justify-between">

          <div>

            <h2 className="text-2xl font-bold mb-2">
              {selectedImage.title}
            </h2>

            <p className="text-gray-400">
              Beautiful Pinterest inspiration
            </p>

          </div>

          {/* Download */}
          <a
            href={selectedImage.image}
            download
            target="_blank"
            className="bg-red-500 px-5 py-3 rounded-full flex items-center gap-2 font-semibold"
          >
            <FaDownload />
            Download
          </a>

        </div>

   </motion.div>



    </div>
  )
}

export default ImageModal