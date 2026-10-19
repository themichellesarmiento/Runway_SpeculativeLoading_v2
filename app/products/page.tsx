import ProductCard from "@/components/ProductCard";
import { supabase } from "@/lib/supabase/createClient";

export default async function Products() {
 const { data: products, error } = await supabase
  .from("Product")
  .select("*")
  .order("createdAt", { ascending: true });
if (error) throw error;

  return (
    <div>
      <h1 className="text-3xl uppercase font-bold mb-8">Shop</h1>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}