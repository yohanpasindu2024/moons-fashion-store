"use client";

import { useState } from "react";
import { MessageCircle } from "lucide-react";

export default function ReturnsPage() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    orderId: "",
    reason: ""
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleReturnRequest = (e: React.MouseEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.phone || !formData.orderId || !formData.reason) {
      alert("Please fill in all fields before clicking the button.");
      return;
    }

    const message = `*Return Request - Moons Clothing* 🔄\n\n*Customer Name:* ${formData.name}\n*Phone:* ${formData.phone}\n*Order ID:* ${formData.orderId}\n*Reason for Return:*\n${formData.reason}\n\nPlease assist me with this return.`;
    
    const encodedMessage = encodeURIComponent(message);
    const whatsappNumber = "94705966400";
    
    window.location.href = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
  };

  return (
    <div className="container mx-auto px-4 py-16 max-w-2xl">
      <h1 className="text-4xl font-extrabold uppercase tracking-tight mb-4 text-center">Request a Return</h1>
      <p className="text-muted-foreground text-center mb-12">
        Fill out the form below with your order details, and we will process your return request via WhatsApp.
      </p>

      <div className="space-y-6 bg-secondary/30 p-8 rounded-2xl border border-border">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-medium">Full Name *</label>
            <input 
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full p-3 bg-background border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-foreground"
              placeholder="John Doe"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium">Phone Number *</label>
            <input 
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className="w-full p-3 bg-background border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-foreground"
              placeholder="07X XXX XXXX"
            />
          </div>
        </div>
        
        <div className="space-y-2">
          <label className="text-sm font-medium">Order ID *</label>
          <input 
            name="orderId"
            value={formData.orderId}
            onChange={handleChange}
            className="w-full p-3 bg-background border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-foreground"
            placeholder="e.g. MOONS-12345"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">Reason for Return *</label>
          <textarea 
            name="reason"
            value={formData.reason}
            onChange={handleChange}
            rows={4}
            className="w-full p-3 bg-background border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-foreground resize-none"
            placeholder="Please describe why you want to return the item..."
          />
        </div>

        <button 
          type="button"
          onClick={handleReturnRequest}
          className="w-full flex justify-center items-center gap-2 bg-[#25D366] text-white py-4 rounded-full font-bold uppercase tracking-wide hover:bg-[#128C7E] transition-all duration-300 mt-4"
        >
          <MessageCircle className="w-5 h-5 fill-current" />
          Request Return via WhatsApp
        </button>
      </div>
    </div>
  );
}
