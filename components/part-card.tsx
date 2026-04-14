import * as React from "react"
import { Plus, Eye, Heart } from "lucide-react"
import { cn } from "@/lib/utils"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Skeleton } from "@/components/ui/skeleton"
import { useFavorites } from "@/hooks/use-favorites"

export interface Part {
  id: string
  name: string
  sku: string
  deviceId: string
  price: number
  stock: number
  category: string
  imageUrl?: string
  quality?: string
}

interface PartCardProps {
  part: Part
  onAddToCart?: (part: Part) => void
  onQuickView?: (part: Part) => void
  className?: string
}

export function PartCard({ part, onAddToCart, onQuickView, className }: PartCardProps) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const favorite = isFavorite(part.id);

  return (
    <Card className={cn("flex flex-col overflow-hidden transition-all hover:shadow-md relative group", className)}>
      <button 
        onClick={(e) => {
          e.stopPropagation();
          toggleFavorite(part.id);
        }}
        className="absolute top-3 right-3 z-10 p-2 rounded-full bg-surface/80 backdrop-blur-sm border border-border shadow-sm opacity-0 group-hover:opacity-100 transition-all duration-200 hover:scale-110 focus:opacity-100 outline-none"
        aria-label={favorite ? "Remove from favorites" : "Add to favorites"}
      >
        <Heart className={cn("w-4 h-4 transition-colors", favorite ? "fill-red-500 text-red-500" : "text-text-muted hover:text-red-500")} />
      </button>
      <div className="relative aspect-square bg-muted/20 p-6">
        {part.imageUrl ? (
          <img
            src={part.imageUrl}
            alt={part.name}
            className="h-full w-full object-contain transition-transform duration-300 hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-muted/50 text-muted-foreground">
            No Image
          </div>
        )}
        <div className="absolute left-2 top-2 flex flex-col gap-1">
          {part.stock > 0 ? (
            <Badge variant="secondary" className="bg-green-100 text-green-800 hover:bg-green-100 dark:bg-green-900/30 dark:text-green-400">
              In Stock
            </Badge>
          ) : (
            <Badge variant="destructive">Out of Stock</Badge>
          )}
          {part.quality && (
            <Badge variant="outline" className="bg-background/80 backdrop-blur-sm">
              {part.quality}
            </Badge>
          )}
        </div>
      </div>
      <CardContent className="flex flex-1 flex-col gap-2 p-4">
        <div className="text-xs text-muted-foreground">{part.category} • {part.sku}</div>
        <h3 className="line-clamp-2 font-medium leading-tight">{part.name}</h3>
        <div className="mt-auto pt-4 text-lg font-bold">
          ${part.price.toFixed(2)}
        </div>
      </CardContent>
      <CardFooter className="grid grid-cols-2 gap-2 p-4 pt-0">
        <Button 
          variant="outline" 
          size="sm" 
          className="w-full"
          onClick={() => onQuickView?.(part)}
        >
          <Eye className="mr-2 h-4 w-4" />
          View
        </Button>
        <Button 
          size="sm" 
          className="w-full"
          disabled={part.stock === 0}
          onClick={() => onAddToCart?.(part)}
        >
          <Plus className="mr-2 h-4 w-4" />
          Add
        </Button>
      </CardFooter>
    </Card>
  )
}

export function PartCardSkeleton() {
  return (
    <Card className="flex flex-col overflow-hidden">
      <Skeleton className="aspect-square w-full rounded-none" />
      <CardContent className="flex flex-1 flex-col gap-2 p-4">
        <Skeleton className="h-3 w-24" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-2/3" />
        <div className="mt-auto pt-4">
          <Skeleton className="h-6 w-20" />
        </div>
      </CardContent>
      <CardFooter className="grid grid-cols-2 gap-2 p-4 pt-0">
        <Skeleton className="h-9 w-full" />
        <Skeleton className="h-9 w-full" />
      </CardFooter>
    </Card>
  )
}
