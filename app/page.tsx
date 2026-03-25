"use client"
import { StarField } from "@/components/star-field"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { useRouter } from "next/navigation"

export default function Home() {
  const [initialHeight, setInitialHeight] = useState(0)
  const router = useRouter()

  // Store initial height on first render
  useEffect(() => {
    if (initialHeight === 0) {
      setInitialHeight(window.innerHeight)
    }
  }, [initialHeight])

  // Handle Feishu login
  const handleFeishuLogin = () => {
    router.push("/dashboard")
  }

  // Use fixed height for hero section based on initial viewport height
  const heroStyle = {
    height: initialHeight ? `${initialHeight}px` : "100vh",
  }

  return (
    <div className="min-h-screen">
      <section className="relative w-full overflow-hidden bg-black" style={heroStyle}>
        <div className="absolute inset-0">
          <StarField blurAmount={0} />
        </div>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <div className="text-center">
            <div
              className="backdrop-blur-sm px-10 py-10 rounded-2xl inline-block relative"
              style={{
                background: "radial-gradient(circle, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.6) 50%, rgba(0,0,0,0.2) 100%)",
              }}
            >
              <h1 className="text-5xl font-extrabold text-white md:text-7xl font-mono tracking-tight">
                Tec Smarter Pay
              </h1>
              <p className="mt-4 text-lg text-gray-300 md:text-xl tracking-wide">
                Faster and safer
              </p>
              <button
                onClick={handleFeishuLogin}
                className="mt-8 bg-white hover:bg-gray-50 text-gray-700 border border-gray-200 rounded-lg transition-all duration-300 px-6 py-3 text-base font-medium flex items-center gap-3 mx-auto shadow-sm hover:shadow-md"
              >
                <svg
                  className="h-5 w-5"
                  viewBox="0 0 24 24"
                  fill="none"
                >
                  <defs>
                    <linearGradient id="feishuGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#00D6B9" />
                      <stop offset="100%" stopColor="#3370FF" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M4.5 7.5C4.5 5.5 6 4 8 4h2l6 5.5L10 15H8c-2 0-3.5-1.5-3.5-3.5v-4z"
                    fill="url(#feishuGradient)"
                  />
                  <path
                    d="M10 15l6-5.5L22 15c0 2-1.5 3.5-3.5 3.5h-5L10 15z"
                    fill="url(#feishuGradient)"
                    opacity="0.7"
                  />
                </svg>
                飞书快捷登录
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
