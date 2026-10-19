import { supabase } from "@/lib/supabase/createClient";
import { simulateLatency } from "@/lib/networkSimulate";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  await simulateLatency();
  const { id } = await params;

  const { data: order, error } = await supabase
    .from("Order")
    .select("*, items:OrderItem(*)")
    .eq("id", id)
    .maybeSingle();

  if (error) return Response.json({ error: error.message }, { status: 500 });
  if (!order) return Response.json({ error: "Order not found" }, { status: 404 });
  return Response.json(order);
}