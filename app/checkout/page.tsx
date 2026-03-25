"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, MessageCircle } from "lucide-react";

// Same mock database for demonstration
const products = [
  { id: "premium-campus-tshirt", title: "Premium Campus Tshirts", price: "LKR 2,500", image: "/images/FB Post.jpg" },
  { id: "campus-tshirts-brand1", title: "Campus Tshirts Brand 1", price: "LKR 2,800", image: "/images/FB Post.png" },
  { id: "moons-classic-black", title: "Moons Classic Tee", price: "LKR 1,900", image: "/images/Logo (1).png" },
  { id: "moons-classic-white", title: "Moons Essential White", price: "LKR 1,900", image: "/images/Logo (2).png" }
];

function CheckoutForm() {
  const searchParams = useSearchParams();
  const productId = searchParams.get("product");
  const sizePreselect = searchParams.get("size") || "M";
  
  const product = products.find(p => p.id === productId) || products[0];

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    address: "",
    city: "",
    size: sizePreselect,
    quantity: "1"
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleWhatsAppCheckout = (e: React.MouseEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.phone || !formData.address || !formData.city) {
      alert("Please fill in all required fields");
      return;
    }

    const message = `*New Order - Moons Clothing* 👕\n\n*Product:* ${product.title}\n*Size:* ${formData.size}\n*Quantity:* ${formData.quantity}\n*Price:* ${product.price}\n\n*Customer Details:*\nName: ${formData.name}\nPhone: ${formData.phone}\nAddress: ${formData.address}, ${formData.city}\n\nPlease confirm my order!`;
    
    const encodedMessage = encodeURIComponent(message);
    const whatsappNumber = "94705966400"; // Based on the reference image phone number 070-5966400
    
    // Using location.href instead of window.open to prevent popup blockers on mobile
    window.location.href = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
      {/* Checkout Form */}
      <div>
        <h2 className="text-2xl font-bold mb-6 border-b pb-4">Delivery Details</h2>
        <div className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Full Name *</label>
              <input 
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full p-3 bg-secondary border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-foreground"
                placeholder="John Doe"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Phone Number *</label>
              <input 
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="w-full p-3 bg-secondary border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-foreground"
                placeholder="07X XXX XXXX"
              />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium">Delivery Address *</label>
            <input 
              name="address"
              value={formData.address}
              onChange={handleChange}
              className="w-full p-3 bg-secondary border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-foreground"
              placeholder="123 Street Name"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">City *</label>
              <input 
                name="city"
                value={formData.city}
                onChange={handleChange}
                className="w-full p-3 bg-secondary border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-foreground"
                placeholder="Colombo"
              />
            </div>
            <div className="space-y-2">
               <label className="text-sm font-medium">Quantity</label>
               <input 
                type="number"
                min="1"
                name="quantity"
                value={formData.quantity}
                onChange={handleChange}
                className="w-full p-3 bg-secondary border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-foreground"
              />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium">Selected Size</label>
            <select 
              name="size"
              value={formData.size}
              onChange={handleChange}
              className="w-full p-3 bg-secondary border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-foreground"
            >
              <option value="S">Small (S)</option>
              <option value="M">Medium (M)</option>
              <option value="L">Large (L)</option>
              <option value="XL">Extra Large (XL)</option>
              <option value="2XL">Double XL (2XL)</option>
            </select>
          </div>

          <button 
            type="button"
            onClick={handleWhatsAppCheckout}
            className="w-full flex justify-center items-center gap-2 bg-[#25D366] text-white py-5 rounded-full font-bold uppercase tracking-wide hover:bg-[#128C7E] transition-all duration-300 mt-8"
          >
            <MessageCircle className="w-5 h-5 fill-current" />
            Complete via WhatsApp
          </button>
        </div>
      </div>

      {/* Order Summary */}
      <div className="bg-secondary/50 p-6 md:p-8 rounded-2xl h-fit border border-border">
        <h2 className="text-xl font-bold mb-6 border-b border-border pb-4">Order Summary</h2>
        <div className="flex gap-4 mb-6">
          <div className="relative w-24 h-24 bg-white rounded-md overflow-hidden shrink-0 border border-border">
            <Image 
              src={product.image} 
              alt={product.title} 
              fill 
              className="object-cover"
            />
          </div>
          <div className="flex flex-col flex-1">
            <h3 className="font-semibold text-lg">{product.title}</h3>
            <p className="text-muted-foreground text-sm">Size: {formData.size}</p>
            <p className="text-muted-foreground text-sm">Qty: {formData.quantity}</p>
            <p className="font-medium mt-auto text-right">{product.price}</p>
          </div>
        </div>
        
        <div className="space-y-3 pt-6 border-t border-border">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Subtotal</span>
            <span>{product.price} <span className="text-xs text-muted-foreground">x {formData.quantity}</span></span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Shipping</span>
            <span>Calculated via WhatsApp</span>
          </div>
          <div className="flex justify-between font-bold text-lg pt-4 border-t border-border">
            <span>Total</span>
            <span>{product.price}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function CheckoutPage() {
  return (
    <div className="container mx-auto px-4 py-12 md:py-24 max-w-6xl">
      <Link href="/#products" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-8 transition-colors">
        <ArrowLeft className="w-4 h-4" /> Back to Shopping
      </Link>
      <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight uppercase mb-12">Checkout</h1>
      
      <Suspense fallback={<div className="animate-pulse h-96 bg-secondary rounded-xl"></div>}>
        <CheckoutForm />
      </Suspense>
    </div>
  );
}
