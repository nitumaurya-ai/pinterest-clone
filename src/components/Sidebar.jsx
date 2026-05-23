const categories = [
  "All",
  "Nature",
  "Travel",
  "Lifestyle",
  "People",
]

function Sidebar({
  selectedCategory,
  setSelectedCategory,
  mobileMenu,
}) {
  return (
    <div
      className={`
        bg-[#1f2937] p-6 min-h-screen
        fixed md:static top-0 left-0 z-50
        duration-300
        ${mobileMenu ? "translate-x-0" : "-translate-x-full"}
        md:translate-x-0
        w-[220px]
      `}
    >

      <h2 className="text-2xl font-bold mb-8 text-red-500">
        Pinterest
      </h2>

      <div className="flex flex-col gap-4">

        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`text-left px-4 py-3 rounded-xl duration-300 ${
              selectedCategory === category
                ? "bg-red-500"
                : "bg-[#111827] hover:bg-[#374151]"
            }`}
          >
            {category}
          </button>
        ))}

      </div>

    </div>
  )
}

export default Sidebar