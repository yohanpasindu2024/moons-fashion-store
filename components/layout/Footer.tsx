import Link from "next/link";
import Image from "next/image";

export function Footer() {
  return (
    <footer className="bg-black text-white dark:bg-zinc-950 dark:border-t dark:border-zinc-800">
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <div className="relative h-10 w-32">
              <Image src="/images/Logo (1).png" alt="Moons Logo" fill className="object-contain" />
            </div>
            <p className="text-zinc-400 text-sm max-w-xs">
              Feel the Unreal. Maximum style, maximum comfort.
            </p>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4 text-lg">Shop</h3>
            <ul className="space-y-2 text-zinc-400 text-sm">
              <li><Link href="/category/all" className="hover:text-white transition-colors">All Products</Link></li>
              <li><Link href="/category/men" className="hover:text-white transition-colors">Men's Tshirts</Link></li>
              <li><Link href="/category/campus" className="hover:text-white transition-colors">Campus Collection</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4 text-lg">Help</h3>
            <ul className="space-y-2 text-zinc-400 text-sm">
              <li><Link href="/info/returns" className="hover:text-white transition-colors">Returns</Link></li>
              <li><Link href="/info/contact-us" className="hover:text-white transition-colors">Contact Us</Link></li>
              <li><Link href="/info/guides" className="hover:text-white transition-colors">Guides</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4 text-lg">Connect</h3>
            <ul className="space-y-2 text-zinc-400 text-sm">
              <li><a href="http://www.facebook.com/sasinthayohan" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Facebook</a></li>
              <li><a href="https://wa.me/94705966400" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">WhatsApp</a></li>
            </ul>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-zinc-800 flex flex-col md:flex-row justify-between items-center text-xs text-zinc-500">
          <p>© {new Date().getFullYear()} Moons Clothing Company. All Rights Reserved. Powered by Sasi Yohan from outlyn.</p>
          <div className="flex gap-4 mt-4 md:mt-0 flex-wrap justify-center">
            <Link href="/info/guides" className="hover:text-white transition-colors">Guides</Link>
            <Link href="/info/terms-of-sale" className="hover:text-white transition-colors">Terms of Sale</Link>
            <Link href="/info/terms-of-use" className="hover:text-white transition-colors">Terms of Use</Link>
            <Link href="/info/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
