"use client"
import { useEffect, useState } from "react"
import OurProcessMobile from "./OurProcessMobile"
import OurProcess from "./OurProcess"
export default function CarSceneWrapper() {
  const [isMobile, setIsMobile] = useState(false)
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768)
    }
    handleResize()
    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [])
  return isMobile ? <OurProcessMobile /> : <OurProcess />
}