"use client"

import * as React from "react"
import { ChevronLeft, Package, AlertCircle, RefreshCw, Search, Clock } from "lucide-react"
import { useRouter, useSearchParams } from "next/navigation"
import { db, collection, getDocs, query, where } from "@/lib/firebase"

import { cn } from "@/lib/utils"
import { useIsMobile } from "@/hooks/use-mobile"
import { useRecentlyViewed } from "@/hooks/use-recently-viewed"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Skeleton } from "@/components/ui/skeleton"
import { ScrollArea } from "@/components/ui/scroll-area"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  BrandCard,
  BrandCardSkeleton,
  type Brand,
} from "@/components/brand-card"
import {
  DeviceCard,
  DeviceCardSkeleton,
  type Device,
} from "@/components/device-card"
import {
  PartCard,
  PartCardSkeleton,
  type Part,
} from "@/components/part-card"

export function DeviceExplorer() {
  const isMobile = useIsMobile()
  const router = useRouter()
  const searchParams = useSearchParams()
  const { recentDevices, addRecentDevice } = useRecentlyViewed()
  
  // URL State
  const brandSlug = searchParams.get("brand")
  const deviceSlug = searchParams.get("device")
  const searchQuery = searchParams.get("q") || ""
  const partsPerPage = parseInt(searchParams.get("limit") || "12", 10)
  const deviceSort = searchParams.get("sort") || "newest" // "newest", "name-asc", "name-desc"
  
  const [brands, setBrands] = React.useState<Brand[]>([])
  const [devices, setDevices] = React.useState<Device[]>([])
  const [parts, setParts] = React.useState<Part[]>([])
  
  const [isLoadingBrands, setIsLoadingBrands] = React.useState(true)
  const [isLoadingDevices, setIsLoadingDevices] = React.useState(false)
  const [isLoadingParts, setIsLoadingParts] = React.useState(false)
  
  const [error, setError] = React.useState<string | null>(null)

  const updateUrl = React.useCallback((updates: Record<string, string | null>) => {
    const params = new URLSearchParams(searchParams.toString())
    Object.entries(updates).forEach(([key, value]) => {
      if (value === null) params.delete(key)
      else params.set(key, value)
    })
    router.push(`?${params.toString()}`, { scroll: false })
  }, [searchParams, router])

  // Fetch Brands
  React.useEffect(() => {
    const fetchBrands = async () => {
      setIsLoadingBrands(true)
      setError(null)
      try {
        const querySnapshot = await getDocs(collection(db, "brands"));
        const fetchedBrands: Brand[] = [];
        querySnapshot.forEach((doc) => {
          fetchedBrands.push({ id: doc.id, ...doc.data() } as Brand);
        });
        setBrands(fetchedBrands);
      } catch (err) {
        console.error(err);
        setError("Failed to load brands. Please try again.")
      } finally {
        setIsLoadingBrands(false)
      }
    }
    fetchBrands()
  }, [])

  // Fetch Devices when Brand is selected
  React.useEffect(() => {
    if (!brandSlug) {
      setDevices([])
      return
    }
    
    const fetchDevices = async () => {
      setIsLoadingDevices(true)
      setError(null)
      try {
        const selectedBrand = brands.find(b => b.slug === brandSlug);
        if (!selectedBrand) return;

        const q = query(collection(db, "devices"), where("brandId", "==", selectedBrand.id));
        const querySnapshot = await getDocs(q);
        let fetchedDevices: Device[] = [];
        querySnapshot.forEach((doc) => {
          fetchedDevices.push({ id: doc.id, ...doc.data() } as Device);
        });
        
        // Apply Sorting
        if (deviceSort === "newest") {
          fetchedDevices = [...fetchedDevices].sort((a, b) => (b.releaseYear || 0) - (a.releaseYear || 0))
        } else if (deviceSort === "name-asc") {
          fetchedDevices = [...fetchedDevices].sort((a, b) => a.name.localeCompare(b.name))
        } else if (deviceSort === "name-desc") {
          fetchedDevices = [...fetchedDevices].sort((a, b) => b.name.localeCompare(a.name))
        }
        
        setDevices(fetchedDevices)
      } catch (err) {
        console.error(err);
        setError(`Failed to load devices.`)
      } finally {
        setIsLoadingDevices(false)
      }
    }
    
    if (brands.length > 0) {
      fetchDevices()
    }
  }, [brandSlug, deviceSort, brands])

  // Fetch Parts when Device is selected
  React.useEffect(() => {
    if (!deviceSlug) {
      setParts([])
      return
    }
    
    const fetchParts = async () => {
      setIsLoadingParts(true)
      setError(null)
      try {
        const selectedDevice = devices.find(d => d.slug === deviceSlug);
        if (!selectedDevice) return;

        const q = query(collection(db, "parts"), where("deviceId", "==", selectedDevice.id));
        const querySnapshot = await getDocs(q);
        let fetchedParts: Part[] = [];
        querySnapshot.forEach((doc) => {
          fetchedParts.push({ id: doc.id, ...doc.data() } as Part);
        });
        
        // Apply Search Filter (Name and Category)
        if (searchQuery) {
          const sq = searchQuery.toLowerCase()
          fetchedParts = fetchedParts.filter(p => 
            p.name.toLowerCase().includes(sq) || 
            (p.category && p.category.toLowerCase().includes(sq)) ||
            p.sku.toLowerCase().includes(sq)
          )
        }
        
        // Apply Pagination (Limit)
        fetchedParts = fetchedParts.slice(0, partsPerPage)
        
        setParts(fetchedParts)
      } catch (err) {
        console.error(err);
        setError(`Failed to load parts.`)
      } finally {
        setIsLoadingParts(false)
      }
    }
    
    if (devices.length > 0) {
      fetchParts()
    }
  }, [deviceSlug, searchQuery, partsPerPage, devices])

  const selectedBrand = brands.find(b => b.slug === brandSlug) || null
  const selectedDevice = devices.find(d => d.slug === deviceSlug) || null

  const handleBrandSelect = React.useCallback((brand: Brand) => {
    updateUrl({ brand: brand.slug, device: null, q: null })
  }, [updateUrl])

  const handleDeviceSelect = React.useCallback((device: Device) => {
    addRecentDevice(device)
    updateUrl({ device: device.slug, q: null })
  }, [updateUrl, addRecentDevice])

  const handleBackToBrands = React.useCallback(() => {
    updateUrl({ brand: null, device: null, q: null })
  }, [updateUrl])

  const handleBackToDevices = React.useCallback(() => {
    updateUrl({ device: null, q: null })
  }, [updateUrl])

  const handleAddToCart = React.useCallback((part: Part) => {
    console.log("Added to cart:", part)
  }, [])

  const handleQuickView = React.useCallback((part: Part) => {
    console.log("Quick view:", part)
  }, [])

  // --- Render Helpers ---

  const renderBreadcrumbs = () => (
    <Breadcrumb className="mb-6">
      <BreadcrumbList>
        <BreadcrumbItem>
          {selectedBrand ? (
            <BreadcrumbLink href="#" onClick={(e) => { e.preventDefault(); handleBackToBrands(); }}>Brands</BreadcrumbLink>
          ) : (
            <BreadcrumbPage>Brands</BreadcrumbPage>
          )}
        </BreadcrumbItem>
        {selectedBrand && (
          <>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              {selectedDevice ? (
                <BreadcrumbLink href="#" onClick={(e) => { e.preventDefault(); handleBackToDevices(); }}>{selectedBrand.name}</BreadcrumbLink>
              ) : (
                <BreadcrumbPage>{selectedBrand.name}</BreadcrumbPage>
              )}
            </BreadcrumbItem>
          </>
        )}
        {selectedDevice && (
          <>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>{selectedDevice.name}</BreadcrumbPage>
            </BreadcrumbItem>
          </>
        )}
      </BreadcrumbList>
    </Breadcrumb>
  )

  const renderError = () => (
    <div className="flex flex-col items-center justify-center py-12 text-center">
      <AlertCircle className="mb-4 h-12 w-12 text-destructive" />
      <h3 className="mb-2 text-lg font-semibold">Something went wrong</h3>
      <p className="mb-6 text-muted-foreground">{error}</p>
      <Button onClick={() => window.location.reload()} variant="outline">
        <RefreshCw className="mr-2 h-4 w-4" />
        Retry
      </Button>
    </div>
  )

  const renderEmpty = (message: string) => (
    <div className="flex flex-col items-center justify-center py-12 text-center">
      <Package className="mb-4 h-12 w-12 text-muted-foreground/50" />
      <h3 className="mb-2 text-lg font-semibold">No results found</h3>
      <p className="text-muted-foreground">{message}</p>
    </div>
  )

  // --- Desktop View ---
  return (
    <div className="flex flex-col gap-6">
      {renderBreadcrumbs()}
      
      {error ? (
        renderError()
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* Sidebar: Brands & Recently Viewed */}
          <div className="col-span-1 md:col-span-3 space-y-6">
            <Card className="sticky top-24">
              <CardHeader>
                <CardTitle>Brands</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <ScrollArea className="h-[300px] md:h-[calc(100vh-400px)] px-4 pb-4">
                  {isLoadingBrands ? (
                    <div className="flex flex-col gap-3">
                      {Array.from({ length: 6 }).map((_, i) => <BrandCardSkeleton key={i} />)}
                    </div>
                  ) : brands.length === 0 ? (
                    renderEmpty("No brands available.")
                  ) : (
                    <div className="flex flex-col gap-3">
                      {brands.map(brand => (
                        <BrandCard
                          key={brand.id}
                          brand={brand}
                          isSelected={selectedBrand?.id === brand.id}
                          onClick={handleBrandSelect}
                        />
                      ))}
                    </div>
                  )}
                </ScrollArea>
              </CardContent>
            </Card>

            {/* Recently Viewed */}
            {recentDevices.length > 0 && (
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm flex items-center gap-2 text-muted-foreground">
                    <Clock className="w-4 h-4" />
                    Recently Viewed
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex flex-col gap-2">
                  {recentDevices.map(device => (
                    <button
                      key={device.id}
                      onClick={() => {
                        const brand = brands.find(b => b.id === device.brandId);
                        if (brand) {
                          updateUrl({ brand: brand.slug, device: device.slug, q: null });
                        }
                      }}
                      className="text-left text-sm hover:text-accent transition-colors p-2 rounded-md hover:bg-accent/10"
                    >
                      {device.name}
                    </button>
                  ))}
                </CardContent>
              </Card>
            )}
          </div>

          {/* Main Content: Devices or Parts */}
          <div className="col-span-1 md:col-span-9">
            {!selectedBrand ? (
              <div className="flex h-[400px] flex-col items-center justify-center rounded-lg border border-dashed bg-muted/10 text-center p-6">
                <Package className="mb-4 h-12 w-12 text-muted-foreground/50" />
                <h3 className="mb-2 text-xl font-semibold">Select a Brand</h3>
                <p className="text-muted-foreground">Choose a brand from the sidebar to view its devices.</p>
              </div>
            ) : !selectedDevice ? (
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h2 className="text-2xl font-bold tracking-tight">{selectedBrand.name} Devices</h2>
                    <p className="text-sm text-muted-foreground">{devices.length} Models available</p>
                  </div>
                  
                  {/* Order by Model Filter */}
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-muted-foreground whitespace-nowrap">Sort by:</span>
                    <Select value={deviceSort} onValueChange={(val) => updateUrl({ sort: val })}>
                      <SelectTrigger className="w-[160px]">
                        <SelectValue placeholder="Sort order" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="newest">Newest First</SelectItem>
                        <SelectItem value="name-asc">Name (A-Z)</SelectItem>
                        <SelectItem value="name-desc">Name (Z-A)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {isLoadingDevices ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {Array.from({ length: 6 }).map((_, i) => <DeviceCardSkeleton key={i} />)}
                  </div>
                ) : devices.length === 0 ? (
                  renderEmpty(`No devices found for ${selectedBrand.name}.`)
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {devices.map(device => (
                      <DeviceCard
                        key={device.id}
                        device={device}
                        onClick={handleDeviceSelect}
                      />
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <div className="space-y-6">
                <div className="flex flex-col gap-4">
                  <div className="flex items-center gap-4">
                    <Button variant="outline" size="icon" onClick={handleBackToDevices} className="shrink-0">
                      <ChevronLeft className="h-4 w-4" />
                    </Button>
                    <div>
                      <h2 className="text-2xl font-bold tracking-tight">{selectedDevice.name} Parts</h2>
                      <p className="text-sm text-muted-foreground">{selectedBrand.name}</p>
                    </div>
                  </div>

                  {/* Filters Bar */}
                  <div className="flex flex-col sm:flex-row gap-4 items-center justify-between bg-surface p-4 rounded-lg border border-border">
                    <div className="relative w-full sm:max-w-xs">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <input
                        type="text"
                        placeholder="Search parts or categories..."
                        value={searchQuery}
                        onChange={(e) => updateUrl({ q: e.target.value || null })}
                        className="w-full pl-9 pr-4 py-2 text-sm bg-transparent border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-accent"
                      />
                    </div>
                    
                    <div className="flex items-center gap-2 w-full sm:w-auto justify-between sm:justify-end">
                      <span className="text-sm text-muted-foreground whitespace-nowrap">Per page:</span>
                      <Select value={partsPerPage.toString()} onValueChange={(val) => updateUrl({ limit: val })}>
                        <SelectTrigger className="w-[80px]">
                          <SelectValue placeholder="12" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="12">12</SelectItem>
                          <SelectItem value="24">24</SelectItem>
                          <SelectItem value="48">48</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>

                {isLoadingParts ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {Array.from({ length: partsPerPage }).map((_, i) => <PartCardSkeleton key={i} />)}
                  </div>
                ) : parts.length === 0 ? (
                  renderEmpty(`No parts found matching your criteria.`)
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {parts.map(part => (
                      <PartCard
                        key={part.id}
                        part={part}
                        onAddToCart={handleAddToCart}
                        onQuickView={handleQuickView}
                      />
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
