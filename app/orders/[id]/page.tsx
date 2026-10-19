import { supabase } from "@/lib/supabase/createClient";
import { notFound } from "next/navigation";

const statusColor: Record<string, string> = {
  placed: "bg-accent-two",
  preparing: "bg-accent-two",
  shipped: "bg-accent-three",
  delivered: "bg-primary text-background",
};

export default async function Order({ params,
}: { params: Promise<{ id: string }>; }) {
  const { id } = await params;
 const { data: order, error } = await supabase
  .from("Order")
  .select("*, items:OrderItem(*)")
  .eq("id", id)
  .maybeSingle();
if (error) throw new Error(error.message);

  if (!order) notFound();

  return (
    <div className="max-w-xl mx-auto">
      <h1 className="text-3xl font-bold mb-2">Order confirmed</h1>
      <p className="text-primary/50 mb-8">Order #{order.id}</p>

      <span
        className={`inline-block rounded-full text-primary text-sm font-bold px-4 py-1.5 mb-8 ${statusColor[order.status] ?? "bg-accent-one"}`}>
        {order.status}
      </span>

      <div className="flex flex-col gap-3 mb-8">
        {order.items.map((item) => (
          <div key={item.id}
            className="flex justify-between bg-accent-one rounded-xl p-4">
            <span>
              {item.name} - {item.quantity}
            </span>
            <span className="font-medium">
              {(item.price * item.quantity).toFixed(2)} SEK
            </span>
          </div>
        ))}
      </div>

      <div className="flex justify-between border-t border-primary/10 pt-6 text-lg font-bold">
        <span>Total</span>
        <span>{order.total.toFixed(2)} SEK</span>
      </div>
    </div>
  );
}