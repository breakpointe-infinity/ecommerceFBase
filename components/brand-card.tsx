import * as React from "react"
import { ChevronRight } from "lucide-react"
import { cn } from "@/lib/utils"
import { Card, CardContent } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"

export interface Brand {
  id: string
  name: string
  slug: string
  logoUrl?: string
  deviceCount?: number
}

interface BrandCardProps {
  brand: Brand
  isSelected?: boolean
  onClick?: (brand: Brand) => void
  className?: string
}

export function BrandCard({ brand, isSelected, onClick, className }: BrandCardProps) {
  return (
    <Card
      className={cn(
        "cursor-pointer transition-all hover:border-primary/50 hover:shadow-sm",
        isSelected && "border-primary ring-1 ring-primary",
        className
      )}
      onClick={() => onClick?.(brand)}
    >
      <CardContent className="flex items-center justify-between p-4">
        <div className="flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-md bg-muted/50 p-2">
            {brand.logoUrl ? (
              <img
                src={brand.logoUrl}
                alt={brand.name}
                className="h-full w-full object-contain"
              />
            ) : (
              <span className="text-lg font-bold text-muted-foreground">
                {brand.name.charAt(0)}
              </span>
            )}
          </div>
          <div>
            <h3 className="font-semibold leading-none tracking-tight">{brand.name}</h3>
            {brand.deviceCount !== undefined && (
              <p className="mt-1 text-sm text-muted-foreground">
                {brand.deviceCount} Devices
              </p>
            )}
          </div>
        </div>
        <ChevronRight className="h-5 w-5 text-muted-foreground" />
      </CardContent>
    </Card>
  )
}

export function BrandCardSkeleton() {
  return (
    <Card>
      <CardContent className="flex items-center justify-between p-4">
        <div className="flex items-center gap-4">
          <Skeleton className="h-12 w-12 rounded-md" />
          <div className="space-y-2">
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-3 w-16" />
          </div>
        </div>
        <Skeleton className="h-5 w-5 rounded-full" />
      </CardContent>
    </Card>
  )
}
