import { notFound } from "next/navigation";
import AddToCartButton from "@/components/UI/AddToCartButton";
import { supabase } from "@/lib/supabase/createClient";

export default async function ProductDetail({ params,
}: { params: Promise<{ id: string }>; }) {
  const { id } = await params;
  const { data: product, error } = await supabase.from("Product").select("*").eq("id", id).maybeSingle()

  if (!product) notFound();

  return (
    <div className="grid md:grid-cols-2 gap-10">
      <div className="aspect-square rounded-2xl bg-accent-one flex items-center justify-center">
        {product.imageUrl ? (
          <img
            src={product.imageUrl}
            alt={product.name}
            className="w-full h-full object-cover rounded-2xl"
          />
        ) : (
          <span className="text-primary/30 text-sm">No image</span>
        )}
      </div>
      <div className="flex flex-col gap-4 max-w-md">
        <h1 className="text-3xl font-bold">{product.name}</h1>
        <span className="inline-block w-fit rounded-full bg-accent-two text-primary text-sm font-bold px-4 py-1.5">
          {product.price} SEK
        </span>
        <p className="text-primary/60 leading-relaxed">{product.description}</p>
        <p className="text-sm text-primary/50">
          {product.color} · size {product.size}
        </p>
        <div className="mt-4 mb-10 md:mb-0">
          <AddToCartButton productId={product.id} />
        </div>
      </div>
    </div>
  );
}