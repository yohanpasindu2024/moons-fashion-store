"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

type ProductType = {
  id: string;
  title: string;
  subtitle: string;
  price: string;
  description: string;
  features: string[];
};

export function ProductClientView({ product }: { product: ProductType }) {
  const [selectedSize, setSelectedSize] = useState("M");

  const handleSizeSelect = (size: string) => {
    setSelectedSize(size);
  };

  return (
    <div className="flex flex-col justify-center">
      <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight uppercase text-foreground">{product.title}</h1>
      <p className="text-lg text-muted-foreground mt-2">{product.subtitle}</p>
      <p className="text-2xl font-medium mt-6">{product.price}</p>

      <div className="mt-8 space-y-4">
        <div className="flex justify-between items-center">
          <h3 className="font-semibold text-lg">Select Size</h3>
          <span className="text-sm font-medium px-3 py-1 bg-secondary rounded-full border border-border">Size {selectedSize}</span>
        </div>
        <div className="flex flex-wrap gap-3">
          {['S', 'M', 'L', 'XL', '2XL'].map((size) => (
            <button
              key={size} 
              type="button"
              onClick={() => handleSizeSelect(size)}
              className={`w-14 h-14 flex items-center justify-center border-2 rounded-xl font-bold transition-all focus:outline-none 
                ${selectedSize === size 
                  ? 'border-orange-600 bg-orange-600 text-white shadow-lg scale-110' 
                  : 'border-border hover:border-foreground/50 hover:bg-secondary text-foreground'}`}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-12 space-y-6">
        <Link 
          href={`/checkout?product=${product.id}&size=${selectedSize}`}
          className="w-full flex justify-center items-center gap-2 bg-foreground text-background py-5 rounded-full font-bold uppercase tracking-wide hover:bg-orange-600 hover:text-white transition-all duration-300 shadow-xl hover:shadow-orange-600/20 hover:-translate-y-1"
        >
          Checkout Now <ArrowRight className="w-5 h-5" />
        </Link>
        
        <p className="text-sm text-center text-muted-foreground">
          Secure checkout via WhatsApp available on the next step.
        </p>
      </div>

      <div className="mt-12 pt-8 border-t border-border">
        <h3 className="font-semibold text-lg mb-4">Description</h3>
        <p className="text-muted-foreground leading-relaxed whitespace-pre-wrap">
          {product.description}
        </p>
        <ul className="mt-6 space-y-2 list-disc list-inside text-muted-foreground">
          {product.features?.map((feature, idx) => (
            <li key={idx} className="marker:text-orange-600">{feature}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
