import * as React from "react"
import { ChevronRight } from "lucide-react"
import { cn } from "@/lib/utils"
import { Card, CardContent } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"

export interface Device {
  id: string
  name: string
  slug: string
  brandId: string
  imageUrl?: string
  releaseYear?: number
  partCount?: number
}

interface DeviceCardProps {
  device: Device
  isSelected?: boolean
  onClick?: (device: Device) => void
  className?: string
}

export function DeviceCard({ device, isSelected, onClick, className }: DeviceCardProps) {
  return (
    <Card
      className={cn(
        "cursor-pointer transition-all hover:border-primary/50 hover:shadow-sm",
        isSelected && "border-primary ring-1 ring-primary",
        className
      )}
      onClick={() => onClick?.(device)}
    >
      <CardContent className="flex items-center justify-between p-4">
        <div className="flex items-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-md bg-muted/50 p-2">
            {device.imageUrl ? (
              <img
                src={device.imageUrl}
                alt={device.name}
                className="h-full w-full object-contain"
              />
            ) : (
              <span className="text-xl font-bold text-muted-foreground">
                {device.name.charAt(0)}
              </span>
            )}
          </div>
          <div>
            <h3 className="font-semibold leading-none tracking-tight">{device.name}</h3>
            <div className="mt-1 flex items-center gap-2 text-sm text-muted-foreground">
              {device.releaseYear && <span>{device.releaseYear}</span>}
              {device.releaseYear && device.partCount !== undefined && <span>•</span>}
              {device.partCount !== undefined && <span>{device.partCount} Parts</span>}
            </div>
          </div>
        </div>
        <ChevronRight className="h-5 w-5 text-muted-foreground" />
      </CardContent>
    </Card>
  )
}

export function DeviceCardSkeleton() {
  return (
    <Card>
      <CardContent className="flex items-center justify-between p-4">
        <div className="flex items-center gap-4">
          <Skeleton className="h-16 w-16 rounded-md" />
          <div className="space-y-2">
            <Skeleton className="h-4 w-32" />
            <Skeleton className="h-3 w-20" />
          </div>
        </div>
        <Skeleton className="h-5 w-5 rounded-full" />
      </CardContent>
    </Card>
  )
}
