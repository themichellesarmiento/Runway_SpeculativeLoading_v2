import { supabase } from "@/lib/supabase/createClient";
import { simulateLatency } from "@/lib/networkSimulate";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  await simulateLatency();
  const { id } = await params;

  const { data, error } = await supabase
    .from("Product")
    .select("*")
    .eq("id", id)
    .maybeSingle();

  if (error) return Response.json({ error: error.message }, { status: 500 });
  if (!data) return Response.json({ error: "Product not found" }, { status: 404 });
  return Response.json(data);
}