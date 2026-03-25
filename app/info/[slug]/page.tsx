import { notFound } from "next/navigation";

const pageContent: Record<string, { title: string; content: string }> = {
  "guides": {
    title: "Official Guides",
    content: "Welcome to the Moons Clothing size and fitting guides. Our t-shirts are true to size. For a more relaxed fit, we recommend sizing up. Hexagon campus tshirts have an athletic cut tailored for maximum comfort during university life."
  },
  "terms-of-sale": {
    title: "Terms of Sale",
    content: "All sales are subject to availability. Prices shown are in LKR. We reserve the right to cancel any orders that exhibit fraudulent behavior. Delivery times range from 3-5 business days depending on your location."
  },
  "terms-of-use": {
    title: "Terms of Use",
    content: "By accessing and using this website, you agree to our policies. All content, logos, and images are the property of Moons Clothing Company and Yaash Ceylon Corporation. Unauthorized use is prohibited."
  },
  "privacy-policy": {
    title: "Privacy Policy",
    content: "Your privacy is important to us. We securely encrypt all your data and only collect the necessary information required to process your orders. We do not sell your personal data to third parties."
  },
  "contact-us": {
    title: "Contact Us",
    content: "Have a question? We're here to help! \n\nWhatsApp: 070-5966400\nEmail: support@moonsclothing.lk\nAddress: Colombo, Sri Lanka."
  }
};

export default async function InfoPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const pageData = pageContent[slug];

  if (!pageData) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-16 md:py-24 max-w-3xl min-h-[60vh]">
      <h1 className="text-4xl md:text-5xl font-extrabold uppercase tracking-tight mb-8 border-b border-border pb-6">{pageData.title}</h1>
      <div className="prose prose-lg dark:prose-invert">
        <p className="text-muted-foreground leading-relaxed whitespace-pre-wrap">
          {pageData.content}
        </p>
      </div>
    </div>
  );
}
