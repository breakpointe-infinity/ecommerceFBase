import { getProducts, initDb } from "@/lib/db";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ShoppingCart } from "lucide-react";

export function DatabaseProducts() {
  // Initialize the database and seed if necessary
  initDb();
  
  // Fetch products from SQLite
  const products = getProducts();

  return (
    <section className="py-16 bg-anchor-deep border-t border-anchor-border">
      <div className="max-w-[1200px] mx-auto px-7">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-white mb-2">
              Live Database Products
            </h2>
            <p className="text-anchor-text-muted text-sm max-w-2xl">
              These products are being fetched directly from our SQLite backend. Prices are stored in cents and formatted on the frontend.
            </p>
          </div>
          <Badge variant="outline" className="w-fit border-accent text-accent bg-accent/10">
            SQLite Backend Active
          </Badge>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <Card key={product.id} className="bg-anchor border-anchor-border flex flex-col h-full">
              <CardHeader className="pb-3">
                <div className="flex justify-between items-start mb-2">
                  <Badge variant="secondary" className="bg-white/10 text-white hover:bg-white/20">
                    {product.brand}
                  </Badge>
                  <span className="text-xs font-mono text-anchor-text-dim">
                    {product.id}
                  </span>
                </div>
                <CardTitle className="text-base text-white leading-tight">
                  {product.description}
                </CardTitle>
              </CardHeader>
              <CardContent className="flex-1 pb-3">
                {/* Empty content area to push footer down */}
              </CardContent>
              <CardFooter className="pt-0 flex items-center justify-between border-t border-anchor-border/50 mt-auto px-6 py-4">
                <div className="text-lg font-bold text-white">
                  {(product.price_cents / 100).toLocaleString("en-US", {
                    style: "currency",
                    currency: "USD",
                  })}
                </div>
                <Button size="sm" className="bg-accent hover:bg-accent-hover text-white h-8 px-3">
                  <ShoppingCart className="w-3.5 h-3.5 mr-1.5" />
                  Add
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
