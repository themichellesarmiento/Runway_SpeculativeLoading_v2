import { supabase } from "@/lib/supabase/createClient";
import { simulateLatency } from "@/lib/networkSimulate";

export async function DELETE(_req: Request, { params }: { params: Promise<{ itemId: string }> }) {
  await simulateLatency();
  const { itemId } = await params;

  const { data: item, error: fetchError } = await supabase
    .from("CartItem")
    .select("id, quantity")
    .eq("id", itemId)
    .maybeSingle();

  if (fetchError) {
    return Response.json({ error: fetchError.message }, { status: 500 });
  }

  if (!item) {
    return Response.json({ error: "Item not found" }, { status: 404 });
  }

  // If quantity > 1, decrement by 1; otherwise remove the row
  if (item.quantity > 1) {
    const { error: updateError } = await supabase
      .from("CartItem")
      .update({ quantity: item.quantity - 1 })
      .eq("id", itemId);

    if (updateError) {
      return Response.json({ error: updateError.message }, { status: 500 });
    }

    return Response.json({ success: true, action: "decremented" });
  } else {
    const { error: deleteError } = await supabase
      .from("CartItem")
      .delete()
      .eq("id", itemId);

    if (deleteError) {
      return Response.json({ error: deleteError.message }, { status: 500 });
    }
    return Response.json({ success: true, action: "deleted" });
  }
}

