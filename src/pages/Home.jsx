import { useEffect, useState, useContext } from "react"

import Sidebar from "../components/Sidebar"
import ImageCard from "../components/ImageCard"
import ImageModal from "../components/ImageModal"

import unsplashAPI from "../api/unsplash"

import { AppContext } from "../context/AppContext"
import SkeletonCard from "../components/SkeletonCard"
import PageWrapper from "../components/PageWrapper"
import MasonryGrid from "../components/MasonryGrid"

function Home() {

  const { savedImages, setSavedImages } =
    useContext(AppContext)

  const [images, setImages] = useState([])
  const [selectedImage, setSelectedImage] =
    useState(null)

  const [search, setSearch] = useState("")
  const [selectedCategory, setSelectedCategory] =
    useState("All")

  const [mobileMenu, setMobileMenu] =
    useState(false)

  const [loading, setLoading] = useState(true)

  const [page, setPage] = useState(1)

  // Fetch Images
  const fetchImages = async () => {
    try {

      setLoading(true)

      const response = await unsplashAPI.get(
        "/photos",
        {
          params: {
            page,
            per_page: 20,
          },
        }
      )

      const data = response.data.map((item) => ({
        id: item.id + Math.random(),
        image: item.urls.regular,
        title:
          item.alt_description ||
          "Pinterest Image",

        category: "Nature",

        height: `${Math.floor(
          Math.random() * 300 + 300
        )}px`,
      }))

      setImages((prev) => [...prev, ...data])

    } catch (error) {
      console.log(error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchImages()
  }, [page])

  // Infinite Scroll
  useEffect(() => {

    const handleScroll = () => {

      const bottom =
        window.innerHeight + window.scrollY >=
        document.body.offsetHeight - 100

      if (bottom && !loading) {
        setPage((prev) => prev + 1)
      }
    }

    window.addEventListener(
      "scroll",
      handleScroll
    )

    return () =>
      window.removeEventListener(
        "scroll",
        handleScroll
      )

  }, [loading])

  // Save Images
  const toggleSave = (image) => {

    const exists = savedImages.find(
      (item) => item.id === image.id
    )

    if (exists) {

      setSavedImages(
        savedImages.filter(
          (item) => item.id !== image.id
        )
      )

    } else {

      setSavedImages([...savedImages, image])
    }
  }

  // Filter
  const filteredImages = images.filter((item) => {

    const matchesSearch =
      item.title
        .toLowerCase()
        .includes(search.toLowerCase())

    const matchesCategory =
      selectedCategory === "All" ||
      item.category === selectedCategory

    return matchesSearch && matchesCategory
  })

  return (
    <PageWrapper>
    <div className="flex">

      {/* Sidebar */}
      <Sidebar
        selectedCategory={selectedCategory}
        setSelectedCategory={
          setSelectedCategory
        }
        mobileMenu={mobileMenu}
      />

      {/* Main */}
      <div className="flex-1">

        {/* Search */}
        <div className="p-6">

          <input
            type="text"
            placeholder="Search images..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            className="w-full bg-[#1f2937] px-5 py-4 rounded-full outline-none"
          />

        </div>

        {/* Grid */}
        <div className="px-6 columns-1 sm:columns-2 md:columns-3
         lg:columns-4 gap-6 space-y-6">

          {filteredImages.map((item) => (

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

        </div>




        

        {/* Loading */}
   {loading && (

 <div className="px-6">
  <MasonryGrid>

    {[...Array(8)].map((_, index) => (

      <SkeletonCard key={index} />

    ))}

  </MasonryGrid>
</div>

  

)}

      </div>

      {/* Modal */}
      <ImageModal
        selectedImage={selectedImage}
        setSelectedImage={
          setSelectedImage
        }
      />

    </div>
    </PageWrapper>

    
  )
}

export default Home