import { useContext } from "react"
import { AppContext } from "../context/AppContext"
import {
  FaPinterest,
  FaHeart,
  FaBookmark,
  FaUserFriends,
} from "react-icons/fa"
import PageWrapper from "../components/PageWrapper"

function Profile() {

  const { savedImages } =
    useContext(AppContext)

  return (
    <PageWrapper>
    <div className="min-h-screen">

      {/* Banner */}
      <div className="h-[300px] rounded-3xl bg-gradient-to-r from-red-500 via-pink-500 to-orange-500 relative overflow-hidden">

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/30"></div>

      </div>

      {/* Profile Card */}
      <div className="relative -mt-24 flex flex-col items-center">

        {/* Avatar */}
        <img
          src="https://i.pravatar.cc/300"
          alt="profile"
          className="w-40 h-40 rounded-full border-8 border-[#111827] object-cover shadow-2xl"
        />

        {/* Name */}
        <h1 className="text-5xl font-bold mt-6">
          Pinterest User
        </h1>

        <p className="text-gray-400 mt-3 text-lg">
          Creative Designer & Photographer
        </p>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-10 w-full max-w-5xl">

          {/* Pins */}
          <div className="bg-[#1f2937] rounded-3xl p-8 text-center">

            <FaPinterest className="text-red-500 text-4xl mx-auto mb-4" />

            <h2 className="text-3xl font-bold">
              240
            </h2>

            <p className="text-gray-400 mt-2">
              Pins
            </p>

          </div>

          {/* Likes */}
          <div className="bg-[#1f2937] rounded-3xl p-8 text-center">

            <FaHeart className="text-pink-500 text-4xl mx-auto mb-4" />

            <h2 className="text-3xl font-bold">
              12K
            </h2>

            <p className="text-gray-400 mt-2">
              Likes
            </p>

          </div>

          {/* Saved */}
          <div className="bg-[#1f2937] rounded-3xl p-8 text-center">

            <FaBookmark className="text-yellow-500 text-4xl mx-auto mb-4" />

            <h2 className="text-3xl font-bold">
              {savedImages.length}
            </h2>

            <p className="text-gray-400 mt-2">
              Saved
            </p>

          </div>

          {/* Followers */}
          <div className="bg-[#1f2937] rounded-3xl p-8 text-center">

            <FaUserFriends className="text-blue-500 text-4xl mx-auto mb-4" />

            <h2 className="text-3xl font-bold">
              8.5K
            </h2>

            <p className="text-gray-400 mt-2">
              Followers
            </p>

          </div>

        </div>

        {/* Bio */}
        <div className="mt-14 bg-[#1f2937] rounded-3xl p-10 max-w-4xl text-center">

          <h2 className="text-3xl font-bold mb-5">
            About Me
          </h2>

          <p className="text-gray-400 leading-8 text-lg">

            Passionate about UI/UX design,
            photography, and creating
            aesthetic Pinterest inspirations.
            I love building modern web
            experiences using React.js and
            beautiful animations.

          </p>

        </div>

      </div>

    </div>
    </PageWrapper>
  )
}

export default Profile