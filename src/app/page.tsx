import { Suspense } from "react"
import HomeContent from "./HomeContent"

export default function Home() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-slate-100 flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
        <p className="text-slate-600">Yükleniyor...</p>
      </div>
    </div>}>
      <HomeContent />
    </Suspense>
  )
}
