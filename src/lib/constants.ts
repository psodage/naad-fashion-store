export const SITE_NAME = "नाद - The Fashion Store";
export const SITE_TAGLINE = "Step Into Style";
export const SITE_DESCRIPTION =
  "Discover premium fashion footwear and streetwear designed for your everyday style. Premium Fashion. Affordable Prices.";
export const SITE_URL = "https://naad.store";

export const FREE_SHIPPING_THRESHOLD = 999;

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/shop" },
  { label: "Sneakers", href: "/category/sneakers" },
  { label: "Shoes", href: "/category/shoes" },
  { label: "Crocs", href: "/category/crocs" },
  { label: "Sandals", href: "/category/sandals" },
  { label: "T-Shirts", href: "/category/t-shirts" },
  { label: "New Arrivals", href: "/shop?sort=newest" },
  { label: "Offers", href: "/shop?sort=biggest-discount" },
] as const;

export const MOBILE_NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Shop All", href: "/shop" },
  { label: "Sneakers", href: "/category/sneakers" },
  { label: "Shoes", href: "/category/shoes" },
  { label: "Crocs", href: "/category/crocs" },
  { label: "Sandals", href: "/category/sandals" },
  { label: "T-Shirts", href: "/category/t-shirts" },
  { label: "New Arrivals", href: "/shop?sort=newest" },
  { label: "Offers", href: "/shop?sort=biggest-discount" },
  { label: "Track Order", href: "/track-order" },
  { label: "Contact", href: "#contact" },
] as const;

export const ANNOUNCEMENTS = [
  { icon: "🚚", text: "Free Shipping Above ₹999" },
  { icon: "💵", text: "Cash on Delivery Available" },
  { icon: "↩️", text: "Easy 7-Day Returns" },
  { icon: "⭐", text: "Premium Quality" },
] as const;

export const FOOTER_LINKS = {
  shop: [
    { label: "All Products", href: "/shop" },
    { label: "Sneakers", href: "/category/sneakers" },
    { label: "Shoes", href: "/category/shoes" },
    { label: "Crocs", href: "/category/crocs" },
    { label: "Sandals", href: "/category/sandals" },
    { label: "T-Shirts", href: "/category/t-shirts" },
  ],
  help: [
    { label: "Track Order", href: "/track-order" },
    { label: "Shipping Policy", href: "#" },
    { label: "Return Policy", href: "#" },
    { label: "FAQs", href: "#" },
    { label: "Size Guide", href: "#" },
    { label: "Contact Us", href: "#contact" },
  ],
  about: [
    { label: "About Us", href: "#" },
    { label: "Our Story", href: "#" },
    { label: "Why Choose Us", href: "#" },
    { label: "Reviews", href: "#" },
    { label: "Privacy Policy", href: "#" },
    { label: "Terms & Conditions", href: "#" },
  ],
} as const;

export const SOCIAL_LINKS = [
  { label: "Instagram", href: "https://instagram.com/naad.thefashionstore", icon: "instagram" },
  { label: "Facebook", href: "https://facebook.com", icon: "facebook" },
  { label: "YouTube", href: "https://youtube.com", icon: "youtube" },
  { label: "WhatsApp", href: "https://wa.me/919999999999", icon: "whatsapp" },
] as const;

export const SIZES = {
  footwear: ["6", "7", "8", "9", "10", "11", "12"],
  clothing: ["S", "M", "L", "XL", "XXL", "3XL"],
} as const;

export const COLORS = [
  { name: "Black", hex: "#111111" },
  { name: "White", hex: "#FFFFFF" },
  { name: "Navy", hex: "#1E3A5F" },
  { name: "Red", hex: "#C41E3A" },
  { name: "Olive", hex: "#556B2F" },
  { name: "Beige", hex: "#D2B48C" },
  { name: "Gray", hex: "#808080" },
  { name: "Brown", hex: "#8B4513" },
] as const;

export const SORT_OPTIONS = [
  { label: "Featured", value: "featured" },
  { label: "Newest", value: "newest" },
  { label: "Price: Low to High", value: "price-low-high" },
  { label: "Price: High to Low", value: "price-high-low" },
  { label: "Best Rated", value: "best-rated" },
  { label: "Biggest Discount", value: "biggest-discount" },
] as const;
