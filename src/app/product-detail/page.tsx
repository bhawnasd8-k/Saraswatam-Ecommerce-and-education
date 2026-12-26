import { Metadata } from "next";
import ProductDetail from "@/app/components/ProductDetail";

export const metadata: Metadata = {
  title: "Panchanaga Kirtimukha with Seated Ganesha on Top Wall Hanging | Saraswatam",
  description:
    "Exquisite antique handcrafted brass Panchanaga Kirtimukha wall hanging with seated Ganesha on top. Premium Indian artisan home decor.",
};

export default function ProductDetailPage() {
  return <ProductDetail />;
}
