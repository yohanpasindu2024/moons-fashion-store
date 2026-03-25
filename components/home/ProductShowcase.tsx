import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const products = [
  {
    id: "premium-campus-tshirt",
    title: "Premium Campus Tshirts",
    subtitle: "Men's & Women's Clothing",
    price: "LKR 2,500",
    image: "/images/FB Post.jpg",
  },
  {
    id: "campus-tshirts-brand1",
    title: "Campus Tshirts Brand 1",
    subtitle: "Exclusive University Collection",
    price: "LKR 2,800",
    image: "/images/one.png",
  },
  {
    id: "moons-classic-black",
    title: "Moons Classic Tee",
    subtitle: "Essential Everyday Wear",
    price: "LKR 1,900",
    image: "/images/222.png",
    contain: true
  },
  {
    id: "moons-classic-white",
    title: "Moons Essential White",
    subtitle: "Essential Everyday Wear",
    price: "LKR 1,900",
    image: "/images/white.png",
    contain: true
  }
];

export function ProductShowcase() {
  return (
    <section id="products" className="py-24 bg-background">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex justify-between items-end mb-12 border-b pb-4 border-foreground/10">
          <div>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tighter uppercase">Latest & Greatest</h2>
            <p className="text-muted-foreground mt-2">The newest drops from Moons Clothing.</p>
          </div>
          <Link href="/category/all" className="hidden md:flex items-center gap-2 font-medium hover:text-orange-600 transition-colors">
            Shop All <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
          {products.map((product) => (
            <Link key={product.id} href={`/product/${product.id}`} className="group cursor-pointer">
              <div className="relative aspect-4/5 bg-secondary rounded-2xl overflow-hidden mb-4">
                <Image 
                  src={product.image} 
                  alt={product.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-semibold text-lg leading-tight">{product.title}</h3>
                  <p className="text-muted-foreground text-sm mt-1">{product.subtitle}</p>
                </div>
                <p className="font-medium whitespace-nowrap ml-4">{product.price}</p>
              </div>
            </Link>
          ))}
        </div>
        
        {/* Mobile View All */}
        <div className="mt-8 flex justify-center md:hidden">
           <Link href="/category/all" className="flex items-center gap-2 font-medium px-6 py-3 border rounded-full hover:bg-foreground hover:text-background transition-colors">
            Shop All <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
