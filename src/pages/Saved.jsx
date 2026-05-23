import { useContext, useState } from "react"

import { AppContext } from "../context/AppContext"

import ImageCard from "../components/ImageCard"
import ImageModal from "../components/ImageModal"
import MasonryGrid from "../components/MasonryGrid"

function Saved() {

  const { savedImages, setSavedImages } =
    useContext(AppContext)

  const [selectedImage, setSelectedImage] =
    useState(null)

  const toggleSave = (image) => {

    setSavedImages(
      savedImages.filter(
        (item) => item.id !== image.id
      )
    )
  }

  return (
    <div>

      <h1 className="text-4xl font-bold mb-10">
        Saved Images
      </h1>

      {savedImages.length === 0 ? (

        <p className="text-gray-400">
          No saved images yet.
        </p>

      ) : (

       <MasonryGrid>

          {savedImages.map((item) => (

            <ImageCard
              key={item.id}
              item={item}
              setSelectedImage={
                setSelectedImage
              }
              savedImages={savedImages.map(
                (item) => item.id
              )}
              toggleSave={() =>
                toggleSave(item)
              }
              likedImages={[]}
              toggleLike={() => {}}
            />

          ))}

        </MasonryGrid>







      )}

      {/* Modal */}
      <ImageModal
        selectedImage={selectedImage}
        setSelectedImage={
          setSelectedImage
        }
      />

    </div>
  )
}

export default Saved