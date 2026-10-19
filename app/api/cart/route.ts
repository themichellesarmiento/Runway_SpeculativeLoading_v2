import { supabase } from "@/lib/supabase/createClient";
import { simulateLatency } from "@/lib/networkSimulate";
import { cookies } from "next/headers";

interface AddToCartBody {
  productId: string;
  quantity?: number;
}

async function getOrCreateCart() {
  const cookieStore = await cookies();
  const cartId = cookieStore.get("cartId")?.value;

  if (cartId) {
    const { data: existing } = await supabase
      .from("Cart")
      .select("*")
      .eq("id", cartId)
      .maybeSingle();
    if (existing) return existing;
  }

  const { data: newCart, error } = await supabase
    .from("Cart")
    .insert({})
    .select()
    .single();
  if (error) throw new Error(error.message);

  cookieStore.set("cartId", newCart.id, { httpOnly: true, path: "/" });
  return newCart;
}

export async function GET() {
  await simulateLatency();
  const cart = await getOrCreateCart();

  const { data: items, error } = await supabase
    .from("CartItem")
    .select("*, product:Product(*)")
    .eq("cartId", cart.id);

  if (error) return Response.json({ error: error.message }, { status: 500 });
  return Response.json({ cartId: cart.id, items });
}

export async function POST(request: Request) {
  await simulateLatency();
  const cart = await getOrCreateCart();
  const { productId, quantity = 1 }: AddToCartBody = await request.json();

  const { data: existing, error: findError } = await supabase
    .from("CartItem")
    .select("*")
    .eq("cartId", cart.id)
    .eq("productId", productId)
    .limit(1)
    .maybeSingle();

  if (findError) return Response.json({ error: findError.message }, { status: 500 });

  if (existing) {
    const { data, error } = await supabase
      .from("CartItem")
      .update({ quantity: existing.quantity + quantity })
      .eq("id", existing.id)
      .select()
      .single();
    if (error) return Response.json({ error: error.message }, { status: 500 });
    return Response.json(data);
  }

  const { data, error } = await supabase
    .from("CartItem")
    .insert({ cartId: cart.id, productId, quantity })
    .select()
    .single();
  if (error) return Response.json({ error: error.message }, { status: 500 });
  return Response.json(data);
}