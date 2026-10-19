import { supabase } from "@/lib/supabase/createClient";
import { simulateLatency } from "@/lib/networkSimulate";

export async function GET() {
  await simulateLatency();
  const { data, error } = await supabase
    .from("Product")
    .select("*")
    .order("createdAt", { ascending: true });

  if (error) return Response.json({ error: error.message }, { status: 500 });
  return Response.json(data);
}