import { supabase } from "@/lib/supabase/createClient";
import { simulateLatency } from "@/lib/networkSimulate";
import { cookies } from "next/headers";

export async function POST() {
  await simulateLatency(1200);

  const cookieStore = await cookies();
  const cartId = cookieStore.get("cartId")?.value;
  if (!cartId) {
    return Response.json({ error: "No cart found" }, { status: 400 });
  }

  const { data: order, error } = await supabase.rpc("checkout_cart", {
    p_cart_id: cartId,
  });

  if (error) return Response.json({ error: error.message }, { status: 500 });
  return Response.json(order);
}