import { Hero3D } from "@/components/home/Hero3D";
import { ProductShowcase } from "@/components/home/ProductShowcase";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 w-full bg-background">
      <Hero3D />
      <ProductShowcase />
    </div>
  );
}
