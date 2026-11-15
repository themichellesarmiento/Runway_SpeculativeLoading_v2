import Link from "next/link";
import { type Product } from "@/types/models";

const ProductCard = ({ product }: { product: Product }) => {
  return (
    <Link
      href={`/products/${product.id}`}
      className="group block p-3 rounded-2xl bg-accent-one hover:bg-[#ECE6DA] border border-primary/5 hover:border-primary/20 transition-all duration-200">
      <div className="aspect-square rounded-xl bg-white/70 overflow-hidden flex items-center justify-center p-4 relative">
        {product.imageUrl ? (
          <img src={product.imageUrl} alt={product.name}
            className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105" />
        ) : (
          <span className="text-primary/30 text-xs font-mono">No image</span>
        )}
      </div>
      <div className="pt-3 pb-1 px-1 flex items-end justify-between gap-2">
        <div className="min-w-0">
          <h3 className="font-bold text-base leading-tight uppercase tracking-tight text-primary truncate">
            {product.name}
          </h3>
          <p className="text-xs text-primary/60 mt-1 truncate">
            {product.color} · size {product.size}
          </p>
        </div>
        <span className="shrink-0 bg-primary text-accent-two rounded-md px-2.5 py-1 text-xs font-mono font-bold tracking-tight shadow-xs">
          {product.price} SEK
        </span>
      </div>
    </Link>
  );
}
export default ProductCard;
