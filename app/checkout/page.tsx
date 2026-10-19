import { cookies } from "next/headers";
import { simulateLatency } from "@/lib/networkSimulate";
import CheckoutForm from "@/components/CheckoutForm";
import { type CartItemWithProduct } from "@/types/models";
import { supabase } from "@/lib/supabase/createClient";

export default async function Checkout() {
  await simulateLatency(900);

  const cookieStore = await cookies();
  const cartId = cookieStore.get("cartId")?.value;

  let itemsWithProduct: CartItemWithProduct[] = [];
  if (cartId) {
    const { data, error } = await supabase
      .from("CartItem")
      .select("*, product:Product(*)")
      .eq("cartId", cartId);
    if (error) throw new Error(error.message);
    itemsWithProduct = data;
  }

  const total = itemsWithProduct.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  return (
    <div className="max-w-md mx-auto">
      <h1 className="text-3xl font-bold mb-8">Checkout</h1>
      <div className="flex flex-col gap-2 mb-8 bg-accent-one rounded-2xl p-4">
        {itemsWithProduct.map((item) => (
          <div key={item.id} className="flex justify-between text-sm">
            <span>
              {item.product.name} × {item.quantity}
            </span>
            <span className="font-medium">
              {(item.product.price * item.quantity).toFixed(2)} SEK
            </span>
          </div>
        ))}
        <div className="flex justify-between border-t border-primary/10 pt-2 mt-2 font-bold">
          <span>Total</span>
          <span>{total.toFixed(2)} SEK</span>
        </div>
      </div>

      <CheckoutForm />
    </div>
  );
}