import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { products } from "@/app/product/[id]/page";

export default function ShopAllPage() {
  return (
    <div className="container mx-auto px-4 py-12 md:py-24 max-w-7xl">
       <Link href="/" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-8 transition-colors">
        <ArrowLeft className="w-4 h-4" /> Back to Home
      </Link>
      
      <div className="mb-12 border-b pb-8 border-foreground/10">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tighter uppercase">All Products</h1>
        <p className="text-muted-foreground mt-4 max-w-2xl text-lg">Explore the full range of Moons Clothing. Premium materials, unmatched style, and ultimate comfort.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-12">
        {products.map((product) => (
          <div key={product.id} className="group cursor-pointer flex flex-col h-full">
            <Link href={`/product/${product.id}`} className="relative aspect-4/5 bg-secondary rounded-2xl overflow-hidden mb-4 block">
              <Image 
                src={product.image} 
                alt={product.title}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </Link>
            <div className="flex flex-col flex-1">
              <Link href={`/product/${product.id}`}>
                <h3 className="font-semibold text-lg leading-tight hover:text-orange-600 transition-colors">{product.title}</h3>
                <p className="text-muted-foreground text-sm mt-1 mb-4">{product.subtitle}</p>
                <p className="font-medium">{product.price}</p>
              </Link>
              <div className="mt-auto pt-4">
                <Link 
                  href={`/product/${product.id}`}
                  className="w-full flex items-center justify-center py-3 border border-foreground rounded-full font-medium hover:bg-foreground hover:text-background transition-all duration-300"
                >
                  View Details
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
