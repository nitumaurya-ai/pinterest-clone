import { createContext, useState, useEffect } from "react"

export const AppContext = createContext()

export const AppProvider = ({ children }) => {

  const [savedImages, setSavedImages] = useState([])
  const [theme, setTheme] = useState(() => {

  return localStorage.getItem("theme") || "dark"
})
useEffect(() => {

  localStorage.setItem(
    "savedImages",
    JSON.stringify(savedImages)
  )

}, [savedImages])

useEffect(() => {

  localStorage.setItem("theme", theme)

}, [theme])

  const [likedImages, setLikedImages] = useState([])
  

  return (
    <AppContext.Provider
      value={{
        savedImages,
        setSavedImages,
        likedImages,
        setLikedImages,
        theme,
        setTheme,
      }}
    >
      {children}
    </AppContext.Provider>
  )
}

