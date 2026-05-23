import Masonry from "react-masonry-css"

function MasonryGrid({ children }) {

  const breakpointColumnsObj = {
    default: 4,
    1100: 3,
    700: 2,
    500: 1,
  }

  return (
    <Masonry
      breakpointCols={breakpointColumnsObj}
      className="flex gap-6"
      columnClassName="space-y-6"
    >
      {children}
    </Masonry>
  )
}

export default MasonryGrid