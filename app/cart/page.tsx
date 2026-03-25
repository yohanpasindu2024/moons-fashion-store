import Link from "next/link";
import { ShoppingBag, ArrowRight } from "lucide-react";

export default function CartPage() {
  return (
    <div className="container mx-auto px-4 py-24 max-w-4xl flex flex-col items-center justify-center min-h-[60vh] text-center">
      <div className="w-24 h-24 bg-secondary rounded-full flex items-center justify-center mb-8">
        <ShoppingBag className="w-12 h-12 text-muted-foreground" />
      </div>
      <h1 className="text-4xl font-extrabold uppercase tracking-tight mb-4">Your Cart is Empty</h1>
      <p className="text-muted-foreground text-lg mb-8 max-w-md">
        Looks like you haven't added anything to your cart yet. Explore our top collections and find your style.
      </p>
      <Link 
        href="/category/all" 
        className="flex items-center gap-2 bg-foreground text-background px-8 py-4 rounded-full font-bold uppercase tracking-wide hover:bg-orange-600 hover:text-white transition-all duration-300"
      >
        Shop Now <ArrowRight className="w-5 h-5" />
      </Link>
    </div>
  );
}
