import { supabase } from "@/lib/supabase/createClient";
import { simulateLatency } from "@/lib/networkSimulate";

export async function DELETE(_req: Request, { params }: { params: Promise<{ itemId: string }> }) {
  await simulateLatency();
  const { itemId } = await params;

  const { error } = await supabase.from("CartItem").delete().eq("id", itemId);
  if (error) return Response.json({ error: error.message }, { status: 500 });
  return Response.json({ success: true });
}

