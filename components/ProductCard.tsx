import Link from "next/link";
import { type Product } from "@/types/models";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/products/${product.id}`}
      className="group block rounded-2xl bg-accent-one overflow-hidden transition-transform hover:-translate-y-1">
      <div className="aspect-square bg-white/60 flex items-center justify-center relative">
        {product.imageUrl ? (
          <img
            src={product.imageUrl}
            alt={product.name}
            className="w-full h-full object-cover"
          />
        ) : (
          <span className="text-primary/30 text-sm">No image</span>
        )}
        <span className="absolute top-3 right-3 rounded-full bg-accent-two text-primary text-sm font-bold px-3 py-1">
          {product.price} SEK
        </span>
      </div>
      <div className="p-4">
        <h3 className="font-bold text-base leading-tight">{product.name}</h3>
        <p className="text-sm text-primary/50 mt-1">
          {product.color} · size {product.size}
        </p>
      </div>
    </Link>
  );
}