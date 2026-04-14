import { Suspense } from "react"
import { DeviceExplorer } from "@/components/device-explorer"
import { Header } from "@/components/layout/Header"
import { Footer } from "@/components/layout/Footer"
import { RefreshCw } from "lucide-react"

export default function ExplorePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1 bg-muted/10">
        <div className="container mx-auto px-4 py-8 md:px-6 lg:py-12">
          <div className="mb-8 flex flex-col gap-2">
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Device Explorer</h1>
            <p className="text-lg text-muted-foreground">
              Find the exact parts you need by browsing our comprehensive device catalog.
            </p>
          </div>
          <Suspense fallback={<div className="flex justify-center py-12"><RefreshCw className="w-8 h-8 animate-spin text-accent" /></div>}>
            <DeviceExplorer />
          </Suspense>
        </div>
      </main>
      <Footer />
    </div>
  )
}
