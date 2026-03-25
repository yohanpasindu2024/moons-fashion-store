import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { ProductClientView } from "./ProductClientView";

// Mock database
export const products = [
  {
    id: "premium-campus-tshirt",
    title: "Premium Campus Tshirts",
    subtitle: "Men's & Women's Clothing",
    price: "LKR 2,500",
    description: "The official Premium Campus Tshirts for all university students. Crafted carefully with the highest quality materials and maximum comfort for daily university life. Best designs, materials, and quality powered by Yaash Ceylon Corporation.",
    features: ["Breathable fabric", "Premium stitching", "Exclusive Hexagon Design", "University Logos"],
    image: "/images/FB Post.jpg",
  },
  {
    id: "campus-tshirts-brand1",
    title: "Campus Tshirts Brand 1",
    subtitle: "Exclusive University Collection",
    price: "LKR 2,800",
    description: "Represent your university with pride! The Brand 1 collection features customized designs for Jaffna, Peradeniya, Kelaniya, Applied Sciences, Colombo, and Eastern universities.",
    features: ["Custom University Logo", "Vibrant colors", "Comfortable fit"],
    image: "/images/one.png",
  },
  {
    id: "moons-classic-black",
    title: "Moons Classic Tee",
    subtitle: "Essential Everyday Wear",
    price: "LKR 1,900",
    description: "The essential black tee for any outfit. Minimalist, premium, and built to last.",
    features: ["100% Cotton", "Minimalist Logo", "Durable color"],
    image: "/images/222.png",
    contain: true
  },
  {
    id: "moons-classic-white",
    title: "Moons Essential White",
    subtitle: "Essential Everyday Wear",
    price: "LKR 1,900",
    description: "Crisp white tee highlighting the Moons aesthetic.",
    features: ["100% Cotton", "Minimalist Logo", "Soft feel"],
    image: "/images/white.png",
    contain: true
  }
];

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = products.find(p => p.id === id);

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-32 text-center">
        <h1 className="text-4xl font-bold">Product not found</h1>
        <Link href="/" className="text-orange-600 hover:underline mt-4 inline-block">Return to Home</Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12 md:py-24 max-w-6xl">
      <Link href="/#products" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-8 transition-colors">
        <ArrowLeft className="w-4 h-4" /> Back to Products
      </Link>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24">
        {/* Product Image */}
        <div className="relative aspect-4/5 bg-secondary rounded-3xl overflow-hidden">
           <Image 
            src={product.image} 
            alt={product.title} 
            fill 
            className="object-cover"
            priority
          />
        </div>

        {/* Product Details (Client Component) */}
        <ProductClientView product={product} />
      </div>
    </div>
  );
}
