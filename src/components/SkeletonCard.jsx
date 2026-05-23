function SkeletonCard() {

  const randomHeight =
    Math.floor(Math.random() * 300 + 250)

  return (
    <div className="mb-6 break-inside-avoid animate-pulse">

      {/* Image Skeleton */}
      <div
        style={{
          height: `${randomHeight}px`,
        }}
        className="bg-gray-700 rounded-2xl"
      ></div>

      {/* Text Skeleton */}
      <div className="mt-4 h-5 bg-gray-700 rounded w-3/4"></div>

    </div>
  )
}

export default SkeletonCard