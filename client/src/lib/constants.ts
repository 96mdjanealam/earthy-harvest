import type { CategoryItem } from "@/types";

export const CURRENCY = process.env.NEXT_PUBLIC_CURRENCY || "$";

export const CATEGORIES: CategoryItem[] = [
  {
    text: "Organic Veggies",
    path: "Vegetables",
    image: "/images/organic_vegitable_image.png",
    bgColor: "#FEF6DA",
  },
  {
    text: "Fresh Fruits",
    path: "Fruits",
    image: "/images/fresh_fruits_image.png",
    bgColor: "#FEE0E0",
  },
  {
    text: "Cold Drinks",
    path: "Drinks",
    image: "/images/bottles_image.png",
    bgColor: "#F0F5DE",
  },
  {
    text: "Instant Food",
    path: "Instant",
    image: "/images/maggi_image.png",
    bgColor: "#E1F5EC",
  },
  {
    text: "Dairy Products",
    path: "Dairy",
    image: "/images/dairy_product_image.png",
    bgColor: "#FEE6CD",
  },
  {
    text: "Bakery & Breads",
    path: "Bakery",
    image: "/images/bakery_image.png",
    bgColor: "#E0F6FE",
  },
  {
    text: "Grains & Cereals",
    path: "Grains",
    image: "/images/grain_image.png",
    bgColor: "#F1E3F9",
  },
];

export const FOOTER_LINKS = [
  {
    title: "Quick Links",
    links: [
      { text: "Home", href: "/" },
      { text: "All Products", href: "/products" },
      { text: "Vegetables", href: "/products/vegetables" },
      { text: "Fresh Fruits", href: "/products/fruits" },
      { text: "My Orders", href: "/my-orders" },
    ],
  },
  {
    title: "Customer Care",
    links: [
      { text: "Delivery Information", href: "/products" },
      { text: "Shopping Cart", href: "/cart" },
      { text: "Add Address", href: "/add-address" },
      { text: "Track your Order", href: "/my-orders" },
      { text: "Seller Portal", href: "/seller" },
    ],
  },
  {
    title: "Connect",
    links: [
      { text: "Instagram", href: "#newsletter" },
      { text: "Twitter", href: "#newsletter" },
      { text: "Facebook", href: "#newsletter" },
      { text: "YouTube", href: "#newsletter" },
    ],
  },
];
